import React from 'react';
import { Link } from 'react-router';

const NewsDetailsCard = ({news}) => {
    // console.log(news);
    const{category_id,image_url,details,title} = news;
    return (
        <div className='py-5'>
            <img className='w-full h-[350px] object-cover' src={image_url} alt="" />
            <h2 className='text-2xl font-bold'>{title}</h2>
            <p>{details}</p>
            <Link className='btn btn-primary' to={`/category/${category_id}`}>All news in this category</Link>

        </div>
    );
};

export default NewsDetailsCard;