import React from 'react'
import {
  AssigneeBox,
  AssigneeImg,
  Box,
  Container,
  Description,
  DueDate,
  DueDateSvg,
  TaskImage,
  Title,
} from './Task.styles'
import { TaskModal } from '../TaskModal'
import { useModalManager } from '../../atom/modalState'
import { Tag, TagEnum } from '../Tag'
import { Assignee } from '../../atom/taskManagerState'

interface TaskProps {
  id: string
  title: string
  description: string | null
  tags: TagEnum[] | null
  assignee: Assignee[] | null
  img: string | null
  dueDate: string | null

  isDragging?: boolean
}

export const Task: React.FC<TaskProps> = ({
  id,
  title,
  description,
  img,
  tags,
  assignee,
  dueDate,
  isDragging,
}) => {
  const { isModalOpen, closeModal, openModal } = useModalManager()

  const handleCloseModal = (e: React.MouseEvent) => {
    e.stopPropagation()
    closeModal()
  }

  return (
    <Container onClick={() => openModal(id)} isDragging={!!isDragging}>
      {tags?.map(tag => (
        <Tag type={tag} />
      ))}
      <Title>{title}</Title>
      {img ? <TaskImage src={img} /> : <Description>{description}</Description>}

      <Box>
        <AssigneeBox>
          {assignee?.map(person => (
            <AssigneeImg src={person.img} />
          ))}
        </AssigneeBox>
        <DueDate>
          {dueDate && (
            <>
              <DueDateSvg />
              {dueDate}
            </>
          )}
        </DueDate>
      </Box>
      {isModalOpen(id) && (
        <TaskModal isOpen={isModalOpen(id)} onClose={handleCloseModal} />
      )}
    </Container>
  )
}
