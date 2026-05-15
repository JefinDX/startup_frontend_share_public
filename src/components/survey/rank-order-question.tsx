"use client"

import { useState } from "react"
import { DragDropContext, Droppable, Draggable, type DropResult } from "@hello-pangea/dnd"
import { GripVertical } from "lucide-react"
import { cn } from "@/lib/utils"

interface RankOrderQuestionProps {
  question: string
  options: string[]
  required?: boolean
  description?: string
  onChange?: (orderedItems: string[]) => void
}

export default function RankOrderQuestion({
  question,
  options,
  required = false,
  description,
  onChange,
}: RankOrderQuestionProps) {
  const [items, setItems] = useState<string[]>(options)

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return

    const newItems = Array.from(items)
    const [reorderedItem] = newItems.splice(result.source.index, 1)
    newItems.splice(result.destination.index, 0, reorderedItem)

    setItems(newItems)
    if (onChange) {
      onChange(newItems)
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-medium">
          {question}
          {required && <span className="ml-1 text-red-500">*</span>}
        </h3>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
        <p className="mt-1 text-sm text-muted-foreground">Drag items to rank them in order of preference.</p>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="rank-list">
          {(provided) => (
            <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-2">
              {items.map((item, index) => (
                <Draggable key={item} draggableId={item} index={index}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      className={cn(
                        "flex items-center rounded-md border p-3",
                        snapshot.isDragging ? "border-primary bg-primary/5" : "",
                      )}
                    >
                      <div {...provided.dragHandleProps} className="mr-3 flex items-center">
                        <GripVertical className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <span className="mr-3 flex h-6 w-6 items-center justify-center rounded-full bg-muted text-sm font-medium">
                        {index + 1}
                      </span>
                      <span>{item}</span>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  )
}
