import React from "react";
import { FaRegBookmark, FaShareAlt, FaStar, FaEye } from "react-icons/fa";
import { Link } from "react-router";

const NewsCard = ({ news }) => {
  const { id, title, author, image_url, details, rating, total_view } = news;

  return (
    <div className="card w-full bg-base-100 shadow-xl rounded-2xl border border-gray-200">
      {/* Author Info + Actions */}
      <div className="flex justify-between items-center p-4">
        <div className="flex items-center gap-3">
          <img
            src={author?.img}
            alt={author?.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <h2 className="font-semibold">{author?.name}</h2>
            <p className="text-sm text-gray-500">
              {new Date(author?.published_date).toLocaleDateString()}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-xl text-gray-500">
          <FaRegBookmark className="cursor-pointer hover:text-primary" />
          <FaShareAlt className="cursor-pointer hover:text-primary" />
        </div>
      </div>

      {/* News Title */}
      <h2 className="px-4 font-bold text-lg text-gray-800">{title}</h2>

      {/* News Image */}
      <figure className="px-4 pt-3">
        <img src={image_url} alt={title} className="rounded-xl" />
      </figure>

      {/* News Details */}
      <div className="p-4 text-gray-600">
        {details.length > 200 ? (
          <p>
            {details.slice(0, 200)}...{" "}
            <Link to={`/news-details/${id}`} className="text-secondary cursor-pointer font-medium">
              Read More
            </Link>
          </p>
        ) : (
          <p>{details}</p>
        )}
      </div>

      {/* Rating + Views */}
      <div className="flex justify-between items-center p-4 border-t">
        <div className="flex items-center gap-2 text-orange-400">
          {[...Array(rating.number)].map(( i) => (
            <FaStar key={i} />
          ))}
          <span className="text-gray-700 font-medium">{rating.number}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <FaEye /> {total_view}
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
