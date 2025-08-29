import React, { useState } from 'react'
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from 'react-beautiful-dnd'
import { Group } from '../../components/Group'
import {
  BoardSection,
  BoardSvg,
  Container,
  CreationBox,
  CreationGroupButton,
  CreationTaskButton,
  CreationWrapper,
  CrossSvg,
  GroupWrapper,
  Header,
  HeaderSection,
  Input,
  InputBox,
  SettingsSvg,
  ShareButton,
  ShareSvg,
  Title,
  View,
} from './Board.styles'
import { Task } from '../../components/Task'
import { CreationTask } from '../../components/CreationTask'
import { useProjectManager } from '../../atom/taskManagerState'
import { useModalManager } from '../../atom/modalState'

export const Board: React.FC = () => {
  const [isGroupModalOpen, setIsGroupModalOpen] = useState(false)
  const [newGroupName, setNewGroupName] = useState('')
  const { taskManagerData, addGroup, setTaskManagerData } = useProjectManager()
  const { activeModal } = useModalManager()

  const toggleGroupModal = () => setIsGroupModalOpen(prev => !prev)

  const handleGroupCreation = () => {
    if (newGroupName.trim()) {
      addGroup(newGroupName)
      setNewGroupName('')
      setIsGroupModalOpen(false)
    }
  }

  const onDragEnd = ({ destination, source, type }: DropResult) => {
    if (!destination) return

    if (type === 'group') {
      const reorderedGroups = Array.from(taskManagerData)
      const [movedGroup] = reorderedGroups.splice(source.index, 1)

      reorderedGroups.splice(destination.index, 0, movedGroup)

      setTaskManagerData(reorderedGroups)

      return
    }

    if (type === 'task') {
      const sourceGroupIndex = taskManagerData.findIndex(
        group => group.id === source.droppableId,
      )
      const destinationGroupIndex = taskManagerData.findIndex(
        group => group.id === destination.droppableId,
      )

      // Создаем глубокие копии исходной и целевой групп
      const sourceGroup = {
        ...taskManagerData[sourceGroupIndex],
        tasks: [...taskManagerData[sourceGroupIndex].tasks],
      }
      const destinationGroup = {
        ...taskManagerData[destinationGroupIndex],
        tasks: [...taskManagerData[destinationGroupIndex].tasks],
      }

      // Извлекаем задачу из исходной группы
      const [movedTask] = sourceGroup.tasks.splice(source.index, 1)

      // Добавляем задачу в целевую группу
      destinationGroup.tasks.splice(destination.index, 0, movedTask)

      // Обновляем массив данных с измененными группами
      const updatedTaskManagerData = [...taskManagerData]

      updatedTaskManagerData[sourceGroupIndex] = sourceGroup
      updatedTaskManagerData[destinationGroupIndex] = destinationGroup

      setTaskManagerData([...updatedTaskManagerData]) // Устанавливаем обновленные данные
    }
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Container>
        <Header>
          <HeaderSection>
            <Title>TITLE</Title>
            <View>
              <BoardSvg />
              <p>Board</p>
            </View>
          </HeaderSection>
          <HeaderSection>
            <ShareButton>
              <ShareSvg />
              <p>SHARE</p>
            </ShareButton>
            <SettingsSvg />
          </HeaderSection>
        </Header>
        <BoardSection>
          <Droppable
            droppableId='all-groups'
            direction='horizontal'
            type='group'
          >
            {groupProvided => (
              <GroupWrapper
                ref={groupProvided.innerRef}
                {...groupProvided.droppableProps}
              >
                {taskManagerData.map((group, groupIndex) => (
                  <Draggable
                    key={group.id}
                    draggableId={group.id}
                    index={groupIndex}
                  >
                    {groupDraggableProvided => (
                      <div
                        ref={groupDraggableProvided.innerRef}
                        {...groupDraggableProvided.draggableProps}
                        {...groupDraggableProvided.dragHandleProps}
                      >
                        <Group
                          title={group.title}
                          taskCount={group.tasks.length}
                          isDraggingOver={false}
                        >
                          <Droppable droppableId={group.id} type='task'>
                            {(taskProvided, taskSnapshot) => (
                              <div
                                ref={taskProvided.innerRef}
                                {...taskProvided.droppableProps}
                              >
                                {group.tasks.map((task, taskIndex) => (
                                  <Draggable
                                    key={task.id}
                                    draggableId={task.id}
                                    index={taskIndex}
                                    isDragDisabled={!!activeModal}
                                  >
                                    {(
                                      taskDraggableProvided,
                                      taskDraggableSnapshot,
                                    ) => (
                                      <div
                                        ref={taskDraggableProvided.innerRef}
                                        {...taskDraggableProvided.draggableProps}
                                        {...taskDraggableProvided.dragHandleProps}
                                      >
                                        <Task
                                          {...task}
                                          isDragging={
                                            taskDraggableSnapshot.isDragging
                                          }
                                        />
                                      </div>
                                    )}
                                  </Draggable>
                                ))}
                                {taskProvided.placeholder}
                              </div>
                            )}
                          </Droppable>
                        </Group>
                      </div>
                    )}
                  </Draggable>
                ))}
                {groupProvided.placeholder}
              </GroupWrapper>
            )}
          </Droppable>
          <CreationWrapper>
            {isGroupModalOpen ? (
              <InputBox>
                <CrossSvg onClick={toggleGroupModal} />
                <Input
                  type='text'
                  value={newGroupName}
                  onChange={e => setNewGroupName(e.target.value)}
                  placeholder='Enter group name'
                />
                <CreationGroupButton onClick={handleGroupCreation}>
                  Create Group
                </CreationGroupButton>
              </InputBox>
            ) : (
              <CreationBox onClick={toggleGroupModal}>
                + Create Group
              </CreationBox>
            )}
          </CreationWrapper>
        </BoardSection>
      </Container>
    </DragDropContext>
  )
}
