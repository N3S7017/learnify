import React, { useState, useRef, useLayoutEffect } from "react";
import { shapes } from "./mapData.js";
import { countries, primaryLanguages } from "./countries.js";

function matches(shape, value) {
  return shape.id === value || shape.name === value || shape.className === value;
}

function countryFor(shape) {
  for (const country of countries) {
    const selectors = country.selector.split(',');
    for (const raw of selectors) {
      const selector = raw.trim();
      if (selector.startsWith('#')) {
        if (shape.id === selector.slice(1)) {
          return country;
        }
      } else if (selector.startsWith('.')) {
        const requiredClasses = selector.slice(1).split('.');
        const classes = (shape.className || '').split(' ');
        const found = requiredClasses.every(name => classes.includes(name));
        if (found) {
          return country;
        }
      } else if (selector === "[name='Italy']" && shape.name === 'Italy') {
        return country;
      }
    }
  }
}
const mapShapes = shapes.map((shape, index) => {
  const country = countryFor(shape);
  return {
    ...shape,
    index: index,
    country: country?.name
  };
});

function isRelatedCountry(shape, related) {
  for (const group of related) {
    for (const value of group) {
      if (matches(shape, value)) {
        return true;
      }
    }
  }
  return false;
}

// World map


export default function WorldMap({
  selected,
  onSelect
}) {
  const [hover, setHover] = useState(null);
  const [bounds, setBounds] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({
    x: 0,
    y: 0
  });
  const [isDragging, setIsDragging] = useState(false);
  const refs = useRef(new Map());
  const svgRef = useRef(null);
  const dragStart = useRef(null);
  const dragged = useRef(false);
  useLayoutEffect(() => {
    if (!hover) {
      setBounds(null);
      return;
    }
    const boxes = [];
    for (const shape of mapShapes) {
      if (shape.country === hover) {
        const node = refs.current.get(shape.index);
        if (node) {
          boxes.push(node.getBBox());
        }
      }
    }
    if (boxes.length === 0) {
      setBounds(null);
      return;
    }
    let left = boxes[0].x;
    let top = boxes[0].y;
    let right = boxes[0].x + boxes[0].width;
    let bottom = boxes[0].y + boxes[0].height;
    for (const box of boxes) {
      left = Math.min(left, box.x);
      top = Math.min(top, box.y);
      right = Math.max(right, box.x + box.width);
      bottom = Math.max(bottom, box.y + box.height);
    }
    setBounds({
      x: (left + right) / 2,
      y: (top + bottom) / 2
    });
  }, [hover]);
  const related = primaryLanguages[selected] || [];
  const active = countries.find(country => country.name === hover);

  function saveRef(index, node) {
    if (node) {
      refs.current.set(index, node);
    } else {
      refs.current.delete(index);
    }
  }

  function handleKeyDown(event, country) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect(country);
    }
  }

  function svgPoint(event) {
    const svg = svgRef.current;
    const point = svg.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    return point.matrixTransform(svg.getScreenCTM().inverse());
  }

  function startPan(event) {
    if (zoom <= 1 || event.button !== 0) return;
    const point = svgPoint(event);
    dragged.current = false;
    dragStart.current = {
      x: point.x,
      y: point.y,
      panX: pan.x,
      panY: pan.y
    };
    setIsDragging(true);
  }

  function movePan(event) {
    if (!dragStart.current) return;
    const point = svgPoint(event);
    const dx = point.x - dragStart.current.x;
    const dy = point.y - dragStart.current.y;
    if (!dragged.current && Math.abs(dx) + Math.abs(dy) > 4) {
      dragged.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (dragged.current) {
      event.preventDefault();
      setPan({
        x: dragStart.current.panX + dx,
        y: dragStart.current.panY + dy
      });
    }
  }

  function stopPan() {
    dragStart.current = null;
    setIsDragging(false);
    if (dragged.current) window.setTimeout(() => {
      dragged.current = false;
    }, 0);
  }

  function renderShape(shape) {
    const {
      tag,
      index,
      country,
      ...attrs
    } = shape;
    const Tag = tag;
    let fill;
    let className = attrs.className || '';
    if (country) {
      className += ' practice-country';
      fill = '#3b82f6';
    }
    if (isRelatedCountry(attrs, related)) {
      fill = '#93c5fd';
    }
    const style = {
      fill: fill,
      transform: country ? 'none' : undefined,
      cursor: country ? 'pointer' : undefined
    };
    return <Tag
      key={index}
      {...attrs}
      ref={node => saveRef(index, node)}
      className={className}
      style={style}
      role={country ? 'button' : undefined}
      tabIndex={country ? 0 : undefined}
      aria-label={country}
      aria-pressed={country ? selected === country : undefined}
      onMouseEnter={country ? () => setHover(country) : undefined}
      onMouseLeave={country ? () => setHover(null) : undefined}
      onFocus={country ? () => setHover(country) : undefined}
      onBlur={country ? () => setHover(null) : undefined}
      onClick={country ? () => {
        if (dragged.current) return;
        onSelect(country);
      } : undefined}
      onKeyDown={country
        ? event => handleKeyDown(event, country)
        : undefined}
    />;
  }

  function renderOverlay() {
    if (!active || !bounds) {
      return null;
    }
    const fill = 'url(#hover-flag)';
    const hoveredShapes = mapShapes.filter(shape => shape.country === hover);
    return <g pointerEvents="none">
      <defs>
        <pattern
          id="hover-flag"
          width="1"
          height="1"
          patternUnits="objectBoundingBox"
          viewBox="0 0 90 60"
          preserveAspectRatio="none"
          dangerouslySetInnerHTML={{
            __html: active.flag
          }}
        />
      </defs>
      <g
        transform={`translate(${bounds.x} ${bounds.y})
                     scale(2.5)
                     translate(${-bounds.x} ${-bounds.y})`}
      >
        {hoveredShapes.map(shape => {
          const {
            tag,
            index,
            country,
            id,
            name,
            className,
            ...attrs
          } = shape;
          const Tag = tag;
          return <Tag
            key={index}
            {...attrs}
            fill={fill}
          />;
        })}
      </g>
      <text
        x={bounds.x}
        y={bounds.y}
        textAnchor="middle"
        fontSize="12"
        fontWeight="bold"
        fill="white"
        stroke="#0b1120"
        strokeWidth="3"
        paintOrder="stroke"
      >
        {hover}
      </text>
    </g>;
  }
  return <div className={`map-zoom-frame ${isDragging ? 'is-dragging' : ''}`}>
    <div className="map-zoom-controls" aria-label="Map zoom controls">
      <button
        type="button"
        onClick={() => setZoom(value => Math.min(4, +(value + .5).toFixed(1)))}
        aria-label="Zoom in"
      >+</button>
      <button
        type="button"
        onClick={() => setZoom(value => Math.max(1, +(value - .5).toFixed(1)))}
        aria-label="Zoom out"
      >−</button>
      <button
        type="button"
        onClick={() => {
          setZoom(1);
          setPan({
            x: 0,
            y: 0
          });
        }}
        aria-label="Reset map zoom and position"
      >{zoom.toFixed(1)}×</button>
    </div>
    <svg
      ref={svgRef}
      viewBox="0 0 2000 857"
      width="2000"
      height="857"
      fill="#ececec"
      stroke="black"
      strokeWidth=".2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-label="Interactive world map"
      style={{
        cursor: zoom > 1 ? 'grab' : 'default',
        touchAction: zoom > 1 ? 'none' : 'auto'
      }}
      onPointerDown={startPan}
      onPointerMove={movePan}
      onPointerUp={stopPan}
      onPointerCancel={stopPan}
    >
      <g transform={`translate(${1000 * (1 - zoom) + pan.x} ${428.5 * (1 - zoom) + pan.y}) scale(${zoom})`}>
        {mapShapes.map(renderShape)}
        {renderOverlay()}
      </g>
    </svg>
  </div>;
}

// Country information
