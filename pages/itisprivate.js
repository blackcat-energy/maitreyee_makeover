import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import toast from 'react-hot-toast';
import styles from '../styles/admin.module.css';

// ─── Login Gate ──────────────────────────────────────────────────
function LoginGate({ onLogin }) {
  const [pwd, setPwd] = useState('');
  const [err, setErr] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/admin-auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: pwd }),
    });
    if (res.ok) {
      onLogin();
    } else {
      setErr('Incorrect password. Try again.');
    }
  };

  return (
    <div className={styles.loginWrap}>
      <div className={styles.loginCard}>
        <span className={styles.loginIcon}>🔐</span>
        <h1>Admin Access</h1>
        <p>Enter your admin password to continue</p>
        <form onSubmit={handleLogin} className={styles.loginForm}>
          <input
            type="password"
            placeholder="Password"
            value={pwd}
            onChange={(e) => { setPwd(e.target.value); setErr(''); }}
            autoFocus
          />
          {err && <p className={styles.error}>{err}</p>}
          <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
            Enter
          </button>
        </form>
      </div>
    </div>
  );
}

// ─── Uploaded Look Card ──────────────────────────────────────────
function UploadedLookCard({ look, onDelete }) {
  return (
    <div className={styles.lookCard}>
      <div className={styles.lookImgGrid}>
        {look.images.slice(0, 4).map((img, i) => (
          <img key={i} src={img} alt={`${look.title} ${i + 1}`} className={styles.lookThumb} />
        ))}
        {look.images.length > 4 && (
          <div className={styles.moreImages}>+{look.images.length - 4} more</div>
        )}
      </div>
      <div className={styles.lookInfo}>
        <h4>{look.title}</h4>
        <span className={`${styles.catBadge} ${styles[look.category]}`}>{look.category}</span>
        <p>{look.images.length} photo{look.images.length !== 1 ? 's' : ''}</p>
      </div>
      <button className={styles.deleteBtn} onClick={() => onDelete(look._id)} title="Delete look">
        🗑
      </button>
    </div>
  );
}

// ─── Admin Dashboard ─────────────────────────────────────────────
function AdminDashboard() {
  const [lookName, setLookName] = useState('');
  const [category, setCategory] = useState('makeup');
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadedLooks, setUploadedLooks] = useState([]);
  const [loadingLooks, setLoadingLooks] = useState(true);
  const fileRef = useRef(null);

  useEffect(() => {
    fetch('/api/looks')
      .then(r => r.json())
      .then(data => setUploadedLooks(data.looks || []))
      .catch(() => { })
      .finally(() => setLoadingLooks(false));
  }, []);

  const handleFilePick = (e) => {
    const picked = Array.from(e.target.files);
    setFiles(picked);
    setPreviews(picked.map(f => URL.createObjectURL(f)));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const dropped = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'));
    setFiles(dropped);
    setPreviews(dropped.map(f => URL.createObjectURL(f)));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!lookName.trim() || files.length === 0) {
      toast.error('Please enter a look name and select at least one photo.');
      return;
    }

    setUploading(true);
    setProgress(0);

    try {
      const formData = new FormData();
      formData.append('lookName', lookName.trim());
      formData.append('category', category);
      files.forEach(f => formData.append('images', f));

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Upload failed');
      }

      const data = await res.json();
      setUploadedLooks(prev => [data.look, ...prev]);
      toast.success(`"${lookName}" uploaded successfully! 🌸`);

      // Reset
      setLookName('');
      setFiles([]);
      setPreviews([]);
      setProgress(0);
      if (fileRef.current) fileRef.current.value = '';
    } catch (err) {
      toast.error(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (lookId) => {
    if (!confirm('Delete this look and all its photos?')) return;
    try {
      const res = await fetch('/api/delete-look', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lookId }),
      });
      if (!res.ok) throw new Error('Delete failed');
      setUploadedLooks(prev => prev.filter(l => l._id !== lookId));
      toast.success('Look deleted.');
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className={styles.dashboard}>
      <div className={styles.dashHeader}>
        <h1>🌸 Admin Panel</h1>
        <p>Upload new looks to the portfolio</p>
      </div>

      <div className={styles.dashGrid}>
        {/* Upload Form */}
        <div className={styles.uploadSection}>
          <h2>Add New Look</h2>
          <form onSubmit={handleSubmit} className={styles.uploadForm}>
            <div className={styles.field}>
              <label>Look Name *</label>
              <input
                type="text"
                placeholder="e.g. Sangeet Glam Look"
                value={lookName}
                onChange={(e) => setLookName(e.target.value)}
                required
              />
            </div>

            <div className={styles.field}>
              <label>Category *</label>
              <div className={styles.catToggle}>
                {['makeup', 'hairdo'].map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={`${styles.catBtn} ${category === c ? styles.catBtnActive : ''}`}
                    onClick={() => setCategory(c)}
                  >
                    {c === 'makeup' ? '💄 Makeup' : '💇 Hairdo'}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.field}>
              <label>Photos * (select multiple)</label>
              <div
                className={styles.dropZone}
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                onClick={() => fileRef.current?.click()}
              >
                {previews.length === 0 ? (
                  <>
                    <span className={styles.dropIcon}>📸</span>
                    <p>Drag &amp; drop photos here, or click to browse</p>
                    <small>JPG, PNG, WEBP — multiple files OK</small>
                  </>
                ) : (
                  <div className={styles.previewGrid}>
                    {previews.map((src, i) => (
                      <img key={i} src={src} alt={`preview ${i + 1}`} className={styles.previewImg} />
                    ))}
                  </div>
                )}
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFilePick}
                  hidden
                />
              </div>
              {files.length > 0 && (
                <p className={styles.fileCount}>{files.length} photo{files.length !== 1 ? 's' : ''} selected</p>
              )}
            </div>

            {uploading && (
              <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{ width: '75%' }} />
              </div>
            )}

            <button
              type="submit"
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
              disabled={uploading}
            >
              {uploading ? 'Uploading…' : 'Upload Look 🌸'}
            </button>
          </form>
        </div>

        {/* All Looks */}
        <div className={styles.uploadedSection}>
          <h2>All Looks ({uploadedLooks.length})</h2>
          {loadingLooks ? (
            <p className={styles.loadingText}>Loading looks…</p>
          ) : uploadedLooks.length === 0 ? (
            <p className={styles.emptyText}>No looks uploaded yet.</p>
          ) : (
            <div className={styles.looksList}>
              {uploadedLooks.map(look => (
                <UploadedLookCard key={look._id} look={look} onDelete={handleDelete} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────
export default function AdminPage() {
  const [authed, setAuthed] = useState(false);

  return (
    <>
      <Head>
        <title>Admin — Seema Majumdar</title>
        <meta name="robots" content="noindex,nofollow" />
      </Head>
      {!authed ? <LoginGate onLogin={() => setAuthed(true)} /> : <AdminDashboard />}
    </>
  );
}
