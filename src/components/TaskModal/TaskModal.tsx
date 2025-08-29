import React from 'react'
import {
  AssigneeSvg,
  Container,
  CrossSvg,
  DateSvg,
  DescriptionBox,
  DetailsBox,
  DetailsSection,
  EstimateSvg,
  Footer,
  FooterBox,
  FooterItem,
  Header,
  Label,
  Modal,
  PrioritySvg,
  RelationshipSvg,
  SectionRow,
  StatusSvg,
  TagSvg,
  Title,
  TrackTimeSvg,
  Value,
} from './TaskModal.styles'

interface TaskData {
  id: string
  title: string
  status: string
  dates: string
  timeEstimate: string
  tags: string[]
  assignees: string
  priority: string
  trackTime: string
  relationships: string
  description: string
  activity: Array<{ text: string; date: string }>
}

interface TaskModalProps {
  isOpen: boolean
  onClose: (e: React.MouseEvent) => void
}

export const TaskModal: React.FC<TaskModalProps> = ({ isOpen, onClose }) => {
  const taskData: TaskData = {
    id: '1',
    title: 'Task 2',
    status: 'TO DO',
    dates: '2024-09-01',
    timeEstimate: '4 h',
    tags: ['Frontend', 'Urgent'],
    assignees: 'John Doe',
    priority: 'High',
    trackTime: '2 h',
    relationships: 'Subtask of Task 1',
    description:
      'This is a detailed description of the task. It needs to be completed by the end of the week.',
    activity: [
      { text: 'Task created', date: '2024-09-01 12:00' },
      { text: 'Status changed to TO DO', date: '2024-09-01 12:15' },
    ],
  }

  if (!isOpen) return null

  return (
    <Container>
      <Modal>
        <Header>
          <Title>{taskData.title}</Title>
        </Header>
        <DetailsSection>
          <DetailsBox>
            <SectionRow>
              <Label>
                <StatusSvg />
                <p>Status</p>
              </Label>
              <Value>{taskData.status}</Value>
            </SectionRow>
            <SectionRow>
              <Label>
                <DateSvg />
                <p>Dates</p>
              </Label>
              <Value>{taskData.dates}</Value>
            </SectionRow>
            <SectionRow>
              <Label>
                <EstimateSvg />
                <p>Time Estimate</p>
              </Label>
              <Value>{taskData.timeEstimate}</Value>
            </SectionRow>
            <SectionRow>
              <Label>
                <TagSvg />
                <p>Tags</p>
              </Label>
              <Value>{taskData.tags.map(tag => `${tag} `)}</Value>
            </SectionRow>
          </DetailsBox>
          <DetailsBox>
            <SectionRow>
              <Label>
                <AssigneeSvg />
                <p>Assignees</p>
              </Label>
              <Value>{taskData.assignees}</Value>
            </SectionRow>
            <SectionRow>
              <Label>
                <PrioritySvg />
                <p>Priority</p>
              </Label>
              <Value>{taskData.priority}</Value>
            </SectionRow>
            <SectionRow>
              <Label>
                <TrackTimeSvg />
                <p>Track Time</p>
              </Label>
              <Value>{taskData.trackTime}</Value>
            </SectionRow>
            <SectionRow>
              <Label>
                <RelationshipSvg />
                <p>Relationships</p>
              </Label>
              <Value>{taskData.relationships}</Value>
            </SectionRow>
          </DetailsBox>
        </DetailsSection>
        <DescriptionBox>
          <textarea
            placeholder='Add description...'
            // value={taskData.description}
          />
        </DescriptionBox>
        <Footer>
          <FooterBox>
            <FooterItem>Custom fiuld</FooterItem>
            <FooterItem>Custom fiuld</FooterItem>
          </FooterBox>
          <FooterBox>
            <FooterItem>Custom fiuld</FooterItem>
            <FooterItem>Custom fiuld</FooterItem>
          </FooterBox>
        </Footer>
      </Modal>
      <CrossSvg onClick={onClose} />
    </Container>
  )
}
