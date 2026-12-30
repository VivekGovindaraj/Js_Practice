import React from 'react'
import { useNavigate } from 'react-router-dom';
const RecentVidoes = () => {

    const navigate =useNavigate();

    const recentVideos = [
  {
    videoId: 1,
    title: "How to Build a Modern MERN Stack Application",
    thumbnail: "https://placehold.co/120x70/1e293b/ffffff?text=MERN",
    views: "24.5K",
    likes: "1.2K",
    comments: "245",
    status: "Published",
    publishedAt: "Dec 28, 2026",
  },
  {
    videoId: 2,
    title: "React JS Complete Beginner Guide",
    thumbnail: "https://placehold.co/120x70/312e81/ffffff?text=React",
    views: "18.2K",
    likes: "980",
    comments: "156",
    status: "Published",
    publishedAt: "Dec 26, 2026",
  },
  {
    videoId: 3,
    title: "Node.js and Express REST API Tutorial",
    thumbnail: "https://placehold.co/120x70/14532d/ffffff?text=Node",
    views: "12.8K",
    likes: "760",
    comments: "98",
    status: "Processing",
    publishedAt: "Dec 24, 2026",
  },
];

  return (
   <>
   <section className="recent-videos-card mt-3">
      <div className="recent-videos-header">
            <div>
                <h3>Recent Vidoes</h3>
                <p>Your latest published vidoes</p>
            </div>
            <button type="button" className="view-all-button" onClick={() => navigate('/youtube/videos')}>View All</button>
        </div>
        <div className="table-responsive">
            <table className="table recent-videos-table">
                <thead>
                    <tr>
                        <th>Video</th>
                        <th>Views</th>
                        <th>Likes</th>
                        <th>Comments</th>
                        <th>Status</th>
                        <th>Published</th>
                    </tr>
                </thead>
               <tbody>
                    {recentVideos.map((video) => (
                        <tr key={video.videoId}>
                        {/* 1. Video */}
                        <td>
                            <div className="video-info">
                            <img
                                src={video.thumbnail}
                                alt={video.title} tabIndex={0}
                                className="video-thumbnail"  onClick={() =>navigate(`/youtube/videos/${video.videoId}`)}
                            />
                            <span className="video-title" onClick={() =>navigate(`/youtube/videos/${video.videoId}`)}>
                                {video.title}
                            </span>
                            </div>
                        </td>

                        {/* 2. Views */}
                        <td>{video.views}</td>

                        {/* 3. Likes */}
                        <td>{video.likes}</td>

                        {/* 4. Comments */}
                        <td>{video.comments}</td>

                        {/* 5. Status */}
                        <td>
                            <span className={`video-status ${video.status.toLowerCase()}`}>
                            {video.status}
                            </span>
                        </td>

                        {/* 6. Published */}
                        <td>{video.publishedAt}</td>
                        </tr>
                    ))}
                    </tbody>
            </table>
            </div>
    </section>
   </>
  )
}

export default RecentVidoes