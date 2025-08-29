import { atom, useRecoilState } from 'recoil'
import { v4 as uuidv4 } from 'uuid'
import { TagEnum } from '../components/Tag'

export interface Assignee {
  name: string
  img: string
}

export interface ITask {
  id: string
  title: string
  description: string | null
  tags: TagEnum[] | null
  assignee: Assignee[] | null
  img: string | null
  dueDate: string | null
}

interface Group {
  id: string
  title: string
  tasks: ITask[]
}

export const taskManagerState = atom<Group[]>({
  key: 'taskManagerState',
  default: [
    {
      id: uuidv4(),
      title: 'IN PROGRESS',
      tasks: [
        {
          id: uuidv4(),
          tags: null,
          title: 'Add frame section',
          description:
            'Create design for frame section Create design for frame section for reki',
          img: 'https://cdn.sanity.io/images/599r6htc/regionalized/80890916035c843b5e8882682b7e2baef4bdd8b2-720x361.png?w=720&h=361&q=75&fit=max&auto=format',
          assignee: [
            {
              name: 'Vlad Plakhotnik',
              img: 'https://phinf.wevpstatic.net/MjAyNDA2MjhfMTA3/MDAxNzE5NTg2NTk4Mzg3.dC7sBzaNq9xJnRwvy8We27iBqvu_-u5OhM6u983F-Vcg.4-8_YdFwDN2rUeY0pAQqWTK0qT9v_T8-EWlLQRMi_wcg.JPEG/7f69aaa4-2fc8-4ec6-bfee-0601a9416c25.jpeg?type=w670',
            },
          ],
          dueDate: '25.11.2024',
        },
        {
          id: uuidv4(),
          tags: null,
          title: 'Create uniq id',
          description: null,
          img: null,
          assignee: null,
          dueDate: null,
        },
      ],
    },
    {
      id: uuidv4(),
      title: 'DONE',
      tasks: [
        {
          id: uuidv4(),
          tags: null,
          title: 'Fix bug in CSS',
          description:
            'Fix small bugs that are essential to prepare for the next release that will happen this quarter.',
          img: null,
          assignee: [
            {
              name: 'Vlad Plakhotnik',
              img: 'https://cdn3.pixelcut.app/1/3/profile_picture_1728ecf2bd.jpg',
            },
            {
              name: 'Vlad Plakhotnik',
              img: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500',
            },
          ],
          dueDate: '25.11.2024',
        },
      ],
    },
  ],
})

export const useProjectManager = () => {
  const [taskManagerData, setTaskManagerData] = useRecoilState(taskManagerState)

  const addGroup = (title: string) => {
    const newGroup: Group = {
      id: uuidv4(),
      title,
      tasks: [],
    }

    setTaskManagerData([...taskManagerData, newGroup])
  }

  const addTaskToGroup = (
    groupId: string,
    tags: TagEnum[],
    title: string,
    img: string | null,
    description: string,
    assignee: Assignee[],
    dueDate: string,
  ) => {
    const updatedTaskManagerData = taskManagerData.map(group => {
      if (group.id === groupId) {
        const newTask: ITask = {
          id: uuidv4(),
          tags,
          title,
          img,
          description,
          assignee,
          dueDate,
        }

        return {
          ...group,
          tasks: [...group.tasks, newTask],
        }
      }

      return group
    })

    setTaskManagerData(updatedTaskManagerData)
  }

  return {
    taskManagerData,
    addGroup,
    addTaskToGroup,
    setTaskManagerData,
  }
}
