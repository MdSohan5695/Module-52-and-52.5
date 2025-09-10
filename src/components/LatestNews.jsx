import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
    return (
        <div className='flex gap-3 px-5 mx-auto mt-5 bg-base-200 p-5'>
            <h1 className='text-base-200 bg-secondary p-3'>Latest</h1>
            <Marquee speed={60} pauseOnHover={true}>
                    <p className='p-3 '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis, sunt! Laborum ex ducimus Lorem ipsum dolor sit amet, consectetur adipisicing elit. Beatae, error. </p>
            </Marquee>
        
        </div>
    );
};

export default LatestNews;