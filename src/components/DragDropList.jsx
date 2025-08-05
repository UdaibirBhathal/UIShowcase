import React, { useState } from 'react';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors
} from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

// Sortable Item Component
function SortableItem({ id, text }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    padding: '12px 16px',
    marginBottom: '8px',
    backgroundColor: isDragging ? '#f8f9fa' : '#ffffff',
    border: '1px solid #ddd',
    borderRadius: '6px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    cursor: 'grab'
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes}>
      <span>• {text}</span>
      <span {...listeners} style={{ cursor: 'grab', fontSize: '18px' }}>☰</span>
    </div>
  );
}

// Main List Component
const DragDropList = () => {
  const [items, setItems] = useState([
    { id: '1', text: 'Read a book' },
    { id: '2', text: 'Write some code' },
    { id: '3', text: 'Go for a walk' },
    { id: '4', text: 'Watch a tutorial' },
    { id: '5', text: 'Take a nap' }
  ]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5
      }
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      const oldIndex = items.findIndex(item => item.id === active.id);
      const newIndex = items.findIndex(item => item.id === over.id);
      setItems(arrayMove(items, oldIndex, newIndex));
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-3">Reorderable List (☰ Handle)</h3>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={items.map(item => item.id)}
          strategy={verticalListSortingStrategy}
        >
          {items.map(item => (
            <SortableItem key={item.id} id={item.id} text={item.text} />
          ))}
        </SortableContext>
      </DndContext>
    </div>
  );
};

export default DragDropList;
