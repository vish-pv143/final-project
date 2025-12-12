import React, { useEffect, useState } from "react";
import axios from "axios";

export default function PhotoGallery() {
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const perPage = 6;
  const [loading, setLoading] = useState(false);

  const fetchPhotos = async (p = 1) => {
    setLoading(true);
    try {
      const res = await axios.get(`https://picsum.photos/v2/list?page=${p}&limit=${perPage}`);
      setPhotos(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPhotos(page); }, [page]);

  return (
    <div>
      <h2>Photo Gallery</h2>
      {loading && <p>Loading images...</p>}
      <div className="row">
        {photos.map(photo => (
          <div key={photo.id} className="col-12 col-md-6 col-lg-4 mb-3">
            <div className="card">
              {/* lazy loading with loading="lazy" */}
              <img loading="lazy" src={`https://picsum.photos/id/${photo.id}/600/400`} alt={photo.author} className="card-img-top" />
              <div className="card-body">
                <h6 className="card-title">{photo.author}</h6>
                <p className="card-text small">ID: {photo.id}</p>
                <a className="btn btn-outline-secondary btn-sm" href={photo.url} target="_blank" rel="noreferrer">View Source</a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="d-flex justify-content-between mt-3">
        <button className="btn btn-secondary" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>Previous</button>
        <div>Page {page}</div>
        <button className="btn btn-secondary" onClick={() => setPage(p => p + 1)}>Next</button>
      </div>
    </div>
  );
}
