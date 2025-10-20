import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import RightAside from '../components/HomeLayout/RightAside';
import NewsDetailscard from '../components/NewsDetailscard';
import { useLoaderData, useParams } from 'react-router';

const NewsDetails = () => {
    const data = useLoaderData();
    const {id} = useParams();
    const [news , setNews] = useState({})
    //  console.log(data, id, news)

     useEffect(() =>{
        const newsDetails = data.find(singleNews => singleNews.id == id)
        setNews(newsDetails);
     }, [data, id, news])
    return (
        <div>
            <header className='py-3'>
                <Header></Header>
                <main className='w-11/12 mx-auto grid grid-cols-12 py-10'>
                <section className='col-span-9'>
                    <h2 className='font-bold mb-5'>News Details</h2>
                    <NewsDetailscard news = {news}></NewsDetailscard>
                </section>
                <aside className='col-span-3'>
                    <RightAside></RightAside>
                </aside>

                </main>
            </header>
        </div>
    );
};

export default NewsDetails;