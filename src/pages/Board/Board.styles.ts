import styled from 'styled-components'
import {
  LuAlignCenterHorizontal,
  LuSettings,
  LuUsers2,
  LuX,
} from 'react-icons/lu'
import { COLORS, FONT_SIZE } from '../../styles/theme'

export const Container = styled.div`
  margin-top: 20px;
  width: 90%;
  display: flex;
  flex-direction: column;
`
export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 30px;
  margin-bottom: 30px;
`

export const BoardSection = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
`

export const GroupWrapper = styled.div`
  display: flex;
  overflow-x: auto;
  width: 70vw;
  flex-wrap: nowrap;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-track {
    background: ${COLORS.WHITE};
  }

  &::-webkit-scrollbar-thumb {
    background-color: ${COLORS.BG};
    border-radius: 10px;
    border: 2px solid ${COLORS.WHITE};
  }
`

export const CreationWrapper = styled.div`
  width: 150px;
  display: flex;
  justify-content: flex-end;
`

export const HeaderSection = styled.div`
  display: flex;
  align-items: center;
  gap: 30px;
`

export const Title = styled.h1`
  font-size: ${FONT_SIZE.XXLARGE};
  text-align: center;
`

export const ShareButton = styled.div`
  width: 90px;
  display: flex;
  align-items: center;
  justify-content: space-around;
  cursor: pointer;
  padding: 5px 15px;
  background-color: ${COLORS.MAIN};
  border-radius: 10px;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
`

export const View = styled.div`
  width: 80px;
  padding: 5px 15px;
  background-color: ${COLORS.WHITE};
  color: ${COLORS.BG};
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: space-around;
`

export const CreationBox = styled.div`
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 10px;
  width: 170px;
  height: 60px;
  border: 2px dotted ${COLORS.MAIN};
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
`

export const BoardSvg = styled(LuAlignCenterHorizontal)`
  width: 20px;
  height: 20px;
`

export const ShareSvg = styled(LuUsers2)`
  width: 20px;
  height: 20px;
`

export const SettingsSvg = styled(LuSettings)`
  cursor: pointer;
  width: 30px;
  height: 30px;
  transition: transform 0.3s ease;

  &:hover {
    transform: rotate(30deg);
  }
`

export const CreationTaskButton = styled.div`
  cursor: pointer;
  width: 30%;
  margin: 20px 0;
  border: 2px dotted ${COLORS.WHITE};
  padding: 10px 25px;
  border-radius: 10px;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
`

export const InputBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
`

export const Input = styled.input`
  font-family: inherit;
  background-color: ${COLORS.BG};
  color: ${COLORS.WHITE};
  width: 150px;
  padding: 10px 20px;
  border-radius: 10px;
  border: 1px solid ${COLORS.WHITE};
`

export const CreationGroupButton = styled.div`
  text-align: center;
  width: 60%;
  cursor: pointer;
  background-color: ${COLORS.MAIN};
  color: ${COLORS.WHITE};
  font-size: ${FONT_SIZE.MEDIUM};
  padding: 5px 10px;
  border-radius: 10px;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
`

export const CrossSvg = styled(LuX)`
  cursor: pointer;
  color: aliceblue;
  left: 50px;
  bottom: 300px;
  width: 30px;
  height: 30px;
`
