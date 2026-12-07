import { Link, useLocation, useNavigate } from 'react-router-dom'
import { announcements } from '../data/announcements'
import { getLocale, t } from '../lib/i18n'

export default function Announcements() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const dates = new Intl.DateTimeFormat(getLocale(), { dateStyle: 'long', timeZone: 'UTC' })
  return <div className="p-4 max-w-lg mx-auto pb-8">
    <Link to="/settings" replace onClick={event => {
      if (state?.fromSettings) {
        event.preventDefault()
        navigate(-1)
      }
    }} className="text-sm text-zinc-400 underline">{t('Back to settings')}</Link>
    <h1 className="text-xl font-bold text-white mb-6 pt-2">{t('Announcements')}</h1>
    {announcements.map((post, index) =>
      <details key={post.date} open={index === 0} className="bg-zinc-900 rounded-2xl p-4 mb-4 text-zinc-300">
        <summary className="cursor-pointer">
          <time dateTime={post.date} className="text-xs text-zinc-500">{dates.format(new Date(post.date))}</time>
          <strong className="block mt-1">{t(post.title)}</strong>
        </summary>
        <p className="text-sm mt-3">{t(post.body)}</p>
      </details>)}
  </div>
}
