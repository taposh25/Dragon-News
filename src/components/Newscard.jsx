
import React from 'react';
import { CiBookmark } from 'react-icons/ci';
import { FaShareAlt } from 'react-icons/fa';
import { Link } from 'react-router';

const Newscard = ({ news }) => {
  const {id, title, author, thumbnail_url, details, rating, total_view } = news;
  const formatedDate = new Date(author.published_date).toLocaleDateString();
  return (
    <div className="card shadow-xl border rounded-2xl overflow-hidden">
      <div className="flex items-center gap-3 p-4">
        <img src={author.img} alt={author.name} className="w-10 h-10 rounded-full" />
        <div >
          <h2 className="font-semibold text-sm">{author.name}</h2>
          <p className="text-xs opacity-70">{formatedDate}</p>

        </div>
        <div className='flex justify-end'>
            <button className='flex gap-2'>
                <CiBookmark />
                <FaShareAlt />
            </button>
        </div>
      </div>
      <h1 className="font-bold text-xl px-4">{title}</h1>
      <figure className="px-4 py-2">
        <img src={thumbnail_url} alt={title} className="w-full rounded-xl" />
      </figure>
      <div className="px-4 pb-3 text-sm opacity-80">
        {details.slice(0, 200)}...
        <Link to={`/news-details/${id}`} className="text-blue-500 cursor-pointer"> Read More</Link>
      </div>
      <div className="flex justify-between items-center px-4 pb-4 text-sm opacity-80">
        <div className="flex items-center gap-2">
          ⭐
          <span>{rating?.number}</span>
        </div>
        <div className="flex items-center gap-2">
          👁️
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default Newscard;