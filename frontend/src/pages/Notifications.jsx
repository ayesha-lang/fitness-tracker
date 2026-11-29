import { useEffect, useState, useCallback } from 'react';
import { deleteNotification, listNotifications, markAllRead, markRead } from '../services/progressService.js';
import { getError } from '../services/api.js';
import Empty from '../components/Empty.jsx';
import Alert from '../components/Alert.jsx';

export default function Notifications() {
  const [data, setData] = useState(null);
  const [msg, setMsg] = useState(null);

  const load = useCallback(() => {
    listNotifications().then(setData).catch((e) => { setMsg({ type: 'error', text: getError(e).message }); setData({ items: [], unread: 0 }); });
  }, []);
  useEffect(() => { load(); }, [load]);

  const act = async (fn) => { try { await fn(); load(); } catch (e) { setMsg({ type: 'error', text: getError(e).message }); } };

  return (
    <>
      <section className="card">
        <div className="row between">
          <h1>Notifications</h1>
          {data?.unread > 0 && <button className="btn btn-ghost" onClick={() => act(markAllRead)}>Mark all read</button>}
        </div>
        <p className="muted">Turn reminders on or off in Settings.</p>
      </section>
      <Alert msg={msg} />
      {!data ? <p className="muted center-text">Loading...</p> : data.items.length === 0 ? <Empty text="No notifications yet." /> : (
        <div className="stack">
          {data.items.map((n) => (
            <div key={n._id} className={`summary-row ${n.read ? '' : 'unread'}`}>
              <div className="icon-tile tile-purple" aria-hidden="true">🔔</div>
              <div className="body"><strong>{n.title}</strong><p className="muted">{n.body} - {new Date(n.createdAt).toLocaleString()}</p></div>
              {!n.read && <button className="btn btn-ghost" onClick={() => act(() => markRead(n._id))}>Read</button>}
              <button className="btn btn-ghost" aria-label="Delete notification" onClick={() => act(() => deleteNotification(n._id))}>✕</button>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
