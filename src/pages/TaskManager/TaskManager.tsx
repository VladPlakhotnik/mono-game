import React, { useState } from 'react'
import { PreviewBoard } from '../../components/PreviewBoard'
import { Box, Container, NewBoard, Title } from './TaskManager.styles'
import { BoardCreation } from '../../components/BoardCreation'

export const TaskManager: React.FC = () => {
  const [isModalOpen, setModalOpen] = useState(false)

  const data = [
    {
      title: 'TFG',
      image: 'f',
      link: 'tfg',
    },
    {
      title: 'oralex',
      image: 'f',
      link: 'oralex',
    },
    {
      title: 'life',
      image: 'f',
      link: 'life',
    },
  ]

  const handleCreateBoard = (title: string, background: string) => {
    console.log('Board Created:', { title, background })
  }

  return (
    <Container>
      <Title>Task Manager</Title>
      <Box>
        {data.map(board => (
          <PreviewBoard {...board} />
        ))}
        <NewBoard onClick={() => setModalOpen(true)}>Create new board</NewBoard>
      </Box>
      {isModalOpen && (
        <BoardCreation
          onClose={() => setModalOpen(false)}
          onCreate={handleCreateBoard}
        />
      )}
    </Container>
  )
}
