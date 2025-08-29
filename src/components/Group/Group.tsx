import { ReactNode, useState, forwardRef } from 'react'
import {
  ClosedContainer,
  Counter,
  CreationTaskButton,
  DownSvg,
  GroupFooter,
  GroupHeader,
  GroupHeaderBox,
  GroupOption,
  HeaderText,
  LeftSvg,
  OpenContainer,
  TaskList,
} from './Group.styles'
import { CreationTask } from '../CreationTask'

interface GroupProps {
  title: string
  taskCount: number
  children: ReactNode
  isDraggingOver?: boolean
}

export const Group = forwardRef<HTMLDivElement, GroupProps>(
  ({ title, taskCount, children, isDraggingOver }, ref) => {
    const [isCollapsed, setIsCollapsed] = useState(true)
    const [isCreationTaskOpen, setIsCreationTaskOpen] = useState(false)

    const toggleCreatinTaskModal = () => setIsCreationTaskOpen(prev => !prev)

    const toggleOpen = () => setIsCollapsed(!isCollapsed)

    return isCollapsed ? (
      <OpenContainer ref={ref} taskCount={taskCount}>
        {isCreationTaskOpen && (
          <CreationTask onClose={toggleCreatinTaskModal} />
        )}
        <GroupHeader>
          <GroupHeaderBox>
            <LeftSvg onClick={toggleOpen} />
            <HeaderText>
              {title} <Counter>{taskCount}</Counter>
            </HeaderText>
          </GroupHeaderBox>
          <GroupOption />
        </GroupHeader>
        <TaskList>{children}</TaskList>
        <GroupFooter>
          <CreationTaskButton onClick={toggleCreatinTaskModal}>
            + Add task
          </CreationTaskButton>
        </GroupFooter>
      </OpenContainer>
    ) : (
      <ClosedContainer onClick={toggleOpen} ref={ref}>
        <DownSvg />
        <HeaderText>
          {title} ({taskCount})
        </HeaderText>
      </ClosedContainer>
    )
  },
)
