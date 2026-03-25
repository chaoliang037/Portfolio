export interface ProjectItem {
  name: string
  description: string
  techStack: string[]
  link: string
}

export const projects: ProjectItem[] = [
  {
    name: 'Portfolio',
    description: '个人作品集网站基础版本，展示项目、技能与联系方式。',
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    link: '#',
  },
]
