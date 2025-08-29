import React, { useState } from 'react'
import {
  BackgroundImage,
  BackgroundSelection,
  ColorBox,
  ColorSelection,
  CreateButton,
  CrossSvg,
  Header,
  Input,
  ModalContainer,
  ModalOverlay,
} from './BoardCreation.styles'

import themeImg1 from '../../assets/img/theme_1.jpg'
import themeImg2 from '../../assets/img/theme_2.png'
import themeImg3 from '../../assets/img/theme_3.jpg'

interface BoardCreationProps {
  onClose: () => void
  onCreate: (title: string, background: string) => void
}

export const BoardCreation: React.FC<BoardCreationProps> = ({
  onClose,
  onCreate,
}) => {
  const [title, setTitle] = useState('')
  const [selectedTheme, setSelectedTheme] = useState('')

  const themeImages: string[] = [
    themeImg1 as string,
    themeImg2 as string,
    themeImg3 as string,
  ]

  const handleCreate = () => {
    if (title && selectedTheme) {
      onCreate(title, selectedTheme)
      onClose()
    }
  }

  return (
    <ModalOverlay>
      <ModalContainer>
        <Header>Create Board</Header>
        <BackgroundSelection>
          {themeImages.map((image, index) => (
            <BackgroundImage
              key={index}
              image={image}
              selected={selectedTheme === image}
              onClick={() => setSelectedTheme(image)}
            />
          ))}
        </BackgroundSelection>
        <ColorSelection>
          {['#0ba759', '#ff6f61', '#6a1b9a'].map((color, index) => (
            <ColorBox
              key={index}
              color={color}
              selected={selectedTheme === color}
              onClick={() => setSelectedTheme(color)}
            />
          ))}
        </ColorSelection>
        <Input
          type='text'
          placeholder='Board title'
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        {/* {title === '' && (
          <span style={{ color: 'red' }}>Board title is required</span>
        )} */}
        <CreateButton
          onClick={handleCreate}
          // disabled={!title || !(selectedBackground || selectedColor)}
        >
          Create
        </CreateButton>
      </ModalContainer>
      <CrossSvg onClick={onClose} />
    </ModalOverlay>
  )
}
