import type { WaterfallPage, WaterfallRequest } from '@kfl-ui/components/dual/vue'

export interface MockTask {
  id: number
  title: string
  owner: string
  done: boolean
}
interface MockCard {
  title: string
  description: string
  height: number
}

export function createMockTasks(): MockTask[] {
  const owners = ['林文', '陈晨', '周宁', '吴悦']
  const phases = ['需求梳理', '设计评审', '交互验收', '文档更新']
  return [
    { id: 1, title: '设计评审', owner: '林文', done: false },
    { id: 2, title: '更新组件文档', owner: '陈晨', done: true },
    ...Array.from({ length: 238 }, (_, index) => ({
      id: index + 3,
      title: phases[index % phases.length] + ' ' + (index + 3),
      owner: owners[Math.floor(index / phases.length) % owners.length],
      done: index % 3 === 0,
    })),
  ]
}

function wait(signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const abort = () => {
      clearTimeout(timer)
      reject(signal.reason)
    }
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', abort)
      resolve()
    }, 350)
    if (signal.aborted) abort()
    else signal.addEventListener('abort', abort, { once: true })
  })
}

export async function loadMockCards({ page, pageSize, signal }: WaterfallRequest): Promise<WaterfallPage<MockCard>> {
  await wait(signal)
  const total = 15
  const start = (page - 1) * pageSize
  const end = Math.min(start + pageSize, total)
  return {
    items: Array.from({ length: Math.max(0, end - start) }, (_, index) => ({
      title: 'Mock 卡片 ' + (start + index + 1),
      description: '第 ' + page + ' 页 · 异步分页数据',
      height: 72 + ((start + index) % 4) * 30,
    })),
    hasMore: end < total,
  }
}
