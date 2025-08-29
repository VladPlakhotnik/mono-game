import React, { useState } from 'react'
import styled, { css } from 'styled-components'
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from 'react-beautiful-dnd'

interface Task {
  id: string
  content: string
}

interface Column {
  id: string
  title: string
  tasks: Task[]
}

const initialData: Column[] = [
  {
    id: 'column-1',
    title: 'To Do',
    tasks: [
      { id: 'task-1', content: 'Task 1' },
      { id: 'task-2', content: 'Task 2' },
    ],
  },
  {
    id: 'column-2',
    title: 'In Progress',
    tasks: [
      { id: 'task-3', content: 'Task 3' },
      { id: 'task-4', content: 'Task 4' },
    ],
  },
  {
    id: 'column-3',
    title: 'Done',
    tasks: [{ id: 'task-5', content: 'Task 5' }],
  },
]

const Container = styled.div`
  display: flex;
  width: 90%;
`

const ColumnContainer = styled.div<{ isDragging: boolean }>`
  margin-right: 8px;
  border: 1px solid lightgrey;
  border-radius: 4px;
  width: 220px;
  display: flex;
  flex-direction: column;
  background-color: ${({ isDragging }) => (isDragging ? '#306075' : '#4e4e4e')};
`

const Title = styled.h3`
  padding: 8px;
`

const TaskList = styled.div<{ isDraggingOver: boolean }>`
  padding: 8px;
  border: ${({ isDraggingOver }) =>
    isDraggingOver ? '2px dashed #74b9ff' : 'none'}; /* Подсвечиваем зону */
  background-color: ${({ isDraggingOver }) =>
    isDraggingOver ? '#dff9fb' : '#f4f4f4'};
  flex-grow: 1;
  min-height: 100px;
`

const TaskContainer = styled.div<{ isDragging: boolean }>`
  border: 1px solid lightgrey;
  padding: 8px;
  margin-bottom: 8px;
  background-color: ${({ isDragging }) => (isDragging ? '#74b9ff' : '#2c2c2c')};
  border-radius: 4px;
  box-shadow: ${({ isDragging }) =>
    isDragging ? '0 4px 8px rgba(0, 0, 0, 0.2)' : 'none'};
  transition: background-color 0.2s ease, transform 0.2s ease; /* Добавлен плавный переход для трансформации */
  transform: ${({ isDragging }) =>
    isDragging ? 'rotate(40deg)' : 'none'}; /* Наклон при перетаскивании */
`

export const Calendar: React.FC = () => {
  const [columns, setColumns] = useState<Column[]>(initialData)

  const onDragEnd = (result: DropResult) => {
    const { source, destination, draggableId, type } = result

    if (!destination) return

    if (type === 'COLUMN') {
      const newColumnOrder = Array.from(columns)
      const [movedColumn] = newColumnOrder.splice(source.index, 1)

      newColumnOrder.splice(destination.index, 0, movedColumn)

      setColumns(newColumnOrder)

      return
    }

    const startColumn = columns.find(col => col.id === source.droppableId)
    const endColumn = columns.find(col => col.id === destination.droppableId)

    if (startColumn && endColumn && startColumn === endColumn) {
      const newTasks = Array.from(startColumn.tasks)
      const [movedTask] = newTasks.splice(source.index, 1)

      newTasks.splice(destination.index, 0, movedTask)

      const newColumn = { ...startColumn, tasks: newTasks }

      setColumns(
        columns.map(col => (col.id === startColumn.id ? newColumn : col)),
      )
    } else if (startColumn && endColumn && startColumn !== endColumn) {
      const startTasks = Array.from(startColumn.tasks)
      const [movedTask] = startTasks.splice(source.index, 1)
      const newStartColumn = { ...startColumn, tasks: startTasks }

      const endTasks = Array.from(endColumn.tasks)

      endTasks.splice(destination.index, 0, movedTask)
      const newEndColumn = { ...endColumn, tasks: endTasks }

      setColumns(
        columns.map(col => {
          if (col.id === startColumn.id) return newStartColumn

          if (col.id === endColumn.id) return newEndColumn

          return col
        }),
      )
    }
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Droppable droppableId='all-columns' direction='horizontal' type='COLUMN'>
        {(providedColumns, snapshotColumns) => (
          <Container
            {...providedColumns.droppableProps}
            ref={providedColumns.innerRef}
          >
            {columns.map((column, columnIndex) => (
              <Draggable
                draggableId={column.id}
                index={columnIndex}
                key={column.id}
              >
                {(providedColumn, snapshotColumn) => (
                  <ColumnContainer
                    {...providedColumn.draggableProps}
                    ref={providedColumn.innerRef}
                    isDragging={snapshotColumn.isDragging}
                  >
                    <Title {...providedColumn.dragHandleProps}>
                      {column.title}
                    </Title>
                    <Droppable droppableId={column.id} type='TASK'>
                      {(providedTasks, snapshotTasks) => (
                        <TaskList
                          {...providedTasks.droppableProps}
                          ref={providedTasks.innerRef}
                          isDraggingOver={snapshotTasks.isDraggingOver}
                        >
                          {column.tasks.map((task, taskIndex) => (
                            <Draggable
                              draggableId={task.id}
                              index={taskIndex}
                              key={task.id}
                            >
                              {(providedTask, snapshotTask) => (
                                <TaskContainer
                                  ref={providedTask.innerRef}
                                  {...providedTask.draggableProps}
                                  {...providedTask.dragHandleProps}
                                  isDragging={snapshotTask.isDragging}
                                >
                                  {task.content}
                                </TaskContainer>
                              )}
                            </Draggable>
                          ))}
                          {providedTasks.placeholder}
                        </TaskList>
                      )}
                    </Droppable>
                  </ColumnContainer>
                )}
              </Draggable>
            ))}
            {providedColumns.placeholder}
          </Container>
        )}
      </Droppable>
    </DragDropContext>
  )
}
