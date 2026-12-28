import './LegacyFairGallery.css'

const archivePrefix = 'https://web.archive.org/web/20040402004521'
const photoFiles = Array.from({ length: 10 }, (_, index) =>
  `${String(index + 1).padStart(3, '0')}.JPG`
)
const localPhotoFiles = new Set(['003.JPG', '005.JPG', '009.JPG', '010.JPG'])
const localPhotoURL = (file) => `${import.meta.env.BASE_URL}legacy/fair-2003/${file}`
const archivedPhotoURL = (file) => `${archivePrefix}/http://64.127.203.109/mflf/pics/${file}`

export default function Gallery() {
  return (
    <section className="legacy-fair-photo-gallery" aria-labelledby="fair-photo-title">
      <h1 id="fair-photo-title" className="legacy-fair-photo-heading">
        Myanmar Fishery and Livestock Fair 2003 Photo Gallery
      </h1>

      <table className="legacy-fair-photo-table">
        <tbody>
          {[0, 1].map((row) => (
            <tr key={row}>
              {photoFiles.slice(row * 5, row * 5 + 5).map((file) => (
                <td key={file} className={file === '002.JPG' ? 'legacy-fair-photo-unavailable' : undefined}>
                  <a
                    className="legacy-fair-photo-link"
                    href={localPhotoFiles.has(file) ? localPhotoURL(file) : archivedPhotoURL(file)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {localPhotoFiles.has(file) ? (
                      <img
                        src={localPhotoURL(file)}
                        alt={file}
                        width="100"
                        height="75"
                      />
                    ) : (
                      <span className="legacy-fair-photo-placeholder" role="img" aria-label={`${file}: photo unavailable`}>
                        Photo unavailable
                      </span>
                    )}
                    <span>{file}</span>
                  </a>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
