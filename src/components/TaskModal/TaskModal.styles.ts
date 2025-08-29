import {
  LuX,
  LuCalendar,
  LuTimer,
  LuTag,
  LuUser,
  LuFlag,
  LuCircleDotDashed,
  LuGitPullRequest,
  LuClock,
} from 'react-icons/lu'
import styled from 'styled-components'
import { COLORS } from '../../styles/theme'

export const Container = styled.div`
  cursor: default;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
`

export const Modal = styled.div`
  background: white;
  padding: 20px;
  width: 1200px;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  background-color: ${COLORS.BG};

  display: flex;
  flex-direction: column;
  align-items: center;
`

export const Header = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding-bottom: 15px;
  border-bottom: 1px solid #ddd;
  margin: 20px 0;
`

export const Title = styled.h2`
  font-size: 24px;
  font-weight: 600;
`

export const DetailsSection = styled.div`
  margin: 20px 0;
  width: 80%;
  display: flex;
  justify-content: space-around;
`

export const DetailsBox = styled.div`
  display: flex;
  flex-direction: column;
`

export const SectionTitle = styled.h3`
  font-size: 18px;
  font-weight: 500;
  margin-bottom: 10px;
`

export const SectionRow = styled.div`
  width: 300px;
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
`

export const Label = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 500;
  color: ${COLORS.WHITE};
`

export const Value = styled.div`
  color: #777;
`

export const DescriptionBox = styled.div`
  margin-top: 10px;
  width: 60%;

  textarea {
    font-family: inherit;
    width: 100%;
    height: 80px;
    border: 1px solid ${COLORS.WHITE};
    padding: 20px;
    border-radius: 5px;
    font-size: 14px;
    resize: none;
    background-color: ${COLORS.BG};
    color: ${COLORS.WHITE};
  }
`

export const Footer = styled.div`
  margin-top: 20px;
  width: 80%;
  display: flex;
  justify-content: space-around;
`

export const FooterBox = styled.div`
  display: flex;
  flex-direction: column;
`

export const FooterItem = styled.div`
  width: 200px;
  height: 100px;
`

export const CrossSvg = styled(LuX)`
  cursor: pointer;
  position: relative;
  left: 50px;
  bottom: 300px;
  width: 30px;
  height: 30px;
`
export const StatusSvg = styled(LuCircleDotDashed)`
  width: 20px;
  height: 20px;
`
export const DateSvg = styled(LuCalendar)`
  width: 20px;
  height: 20px;
`
export const EstimateSvg = styled(LuTimer)`
  width: 20px;
  height: 20px;
`
export const TagSvg = styled(LuTag)`
  width: 20px;
  height: 20px;
`
export const AssigneeSvg = styled(LuUser)`
  width: 20px;
  height: 20px;
`
export const PrioritySvg = styled(LuFlag)`
  width: 20px;
  height: 20px;
`
export const TrackTimeSvg = styled(LuClock)`
  width: 20px;
  height: 20px;
`
export const RelationshipSvg = styled(LuGitPullRequest)`
  width: 20px;
  height: 20px;
`
