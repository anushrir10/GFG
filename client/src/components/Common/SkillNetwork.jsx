import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const SkillNetwork = ({ data }) => {
  const svgRef = useRef();

  useEffect(() => {
    if (!data || !data.nodes) return;

    const width = 800;
    const height = 400;

    const svg = d3.select(svgRef.current)
      .attr('viewBox', [0, 0, width, height])
      .style('width', '100%')
      .style('height', 'auto');

    svg.selectAll('*').remove();

    const simulation = d3.forceSimulation(data.nodes)
      .force('link', d3.forceLink(data.links).id(d => d.id).distance(100))
      .force('charge', d3.forceManyBody().strength(-150))
      .force('center', d3.forceCenter(width / 2, height / 2));

    const link = svg.append('g')
      .attr('stroke', '#333')
      .attr('stroke-opacity', 0.6)
      .selectAll('line')
      .data(data.links)
      .join('line')
      .attr('stroke-width', d => Math.sqrt(d.value) * 2);

    const node = svg.append('g')
      .attr('stroke', '#121212')
      .attr('stroke-width', 1.5)
      .selectAll('g')
      .data(data.nodes)
      .join('g')
      .call(drag(simulation));

    node.append('circle')
      .attr('r', 8)
      .attr('fill', '#2f8d46');

    node.append('text')
      .attr('x', 12)
      .attr('y', 4)
      .text(d => d.name)
      .style('fill', '#e0e0e0')
      .style('font-size', '10px')
      .style('pointer-events', 'none');

    simulation.on('tick', () => {
      link
        .attr('x1', d => d.source.x)
        .attr('y1', d => d.source.y)
        .attr('x2', d => d.target.x)
        .attr('y2', d => d.target.y);

      node.attr('transform', d => `translate(${d.x},${d.y})`);
    });

    function drag(simulation) {
      function dragstarted(event) {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        event.subject.fx = event.subject.x;
        event.subject.fy = event.subject.y;
      }
      function dragged(event) {
        event.subject.fx = event.x;
        event.subject.fy = event.y;
      }
      function dragended(event) {
        if (!event.active) simulation.alphaTarget(0);
        event.subject.fx = null;
        event.subject.fy = null;
      }
      return d3.drag()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended);
    }
  }, [data]);

  return (
    <div className="bg-[#1e1e1e] border border-[#333] p-6 rounded-xl">
      <h3 className="text-xl font-bold text-white mb-4">Campus Skill Network</h3>
      <div className="overflow-hidden rounded-lg bg-[#121212]">
        <svg ref={svgRef}></svg>
      </div>
      <p className="text-gray-500 text-xs mt-3">Nodes are students. Lines represent shared skills (React, Node, etc.). Drag to rearrange.</p>
    </div>
  );
};

export default SkillNetwork;
