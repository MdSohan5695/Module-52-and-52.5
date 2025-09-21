import React, { useEffect, useState } from 'react';
import Header from '../Header';
import RightAside from '../homeLayout/RightAside';
import NewsDetailsCard from '../NewsDetailsCard';
import { useLoaderData, useParams } from 'react-router';

const NewsDetails = () => {
    const data = useLoaderData();
    const{id} = useParams();
    

    const [news,setNews] = useState({});
    // console.log(id,data, news);

useEffect(() => {
    const newsDetails = data.find((singleNews) => singleNews.id == id);
    setNews(newsDetails);
},[id,data])
   
    return (
        <div>
            <header className='py-5' >
                <Header ></Header>
            </header>
            <main className='grid grid-cols-12 w-11/12 mx-auto gap-5 py-5'>
                <div className='col-span-9'>
                    <h1>Dragon News</h1>
                    <NewsDetailsCard news ={news}></NewsDetailsCard>
                </div>
                <aside className='col-span-3'>
                    <RightAside></RightAside>
                </aside>
            </main>
        </div>
    );
};

export default NewsDetails;