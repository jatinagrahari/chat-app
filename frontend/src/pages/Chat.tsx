import type { FC } from 'react'

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface ChatProps {}

const Chat: FC<ChatProps> = () => {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-50">
      <p className="text-gray-600">Chat page placeholder.</p>
    </div>
  )
}

export default Chat
