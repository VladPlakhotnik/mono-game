import {
  Container,
  CreationButton,
  CrossSvg,
  Input,
  InputBox,
  Modal,
  Textarea,
  Title,
} from './CreationTask.styles'

interface CreationTaskProps {
  onClose: () => void
}

export const CreationTask: React.FC<CreationTaskProps> = ({ onClose }) => {
  return (
    <Container>
      <Modal>
        <Title>Create task</Title>
        <InputBox>
          <p>Title</p>
          <Input placeholder='Title' />
        </InputBox>
        <InputBox>
          <p>Description</p>
          <Textarea placeholder='Description' />
        </InputBox>
        <InputBox>
          <p>Status</p>
          <Input placeholder='Title' />
        </InputBox>
        <InputBox>
          <p>Date</p>
          <Input placeholder='21.10.2024' />
        </InputBox>
        <CreationButton>Create</CreationButton>
      </Modal>
      <CrossSvg onClick={onClose} />
    </Container>
  )
}
