import React from 'react'
import Navbar from './Navbar'
import { albumsData, songsData } from '../assets/assets'
import Albums from './Albums'
import Songs from './Songs'

const Home = () => {
  return (
    <>
      <Navbar />
      <div className="px-6 pt-4 mt-2 text-white bg-gradient-to-b from-neutral-900 to-black min-h-screen">
        <div className="mb-8">
          <h1 className="mb-4 text-2xl font-bold">Featured Charts</h1>
          <div className="flex gap-4 overflow-x-auto scrollbar-hide">
            {albumsData.map((item) => (
              <Albums
                key={item.id}
                name={item.name}
                desc={item.desc}
                id={item.id}
                image={item.image}
              />
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h1 className="mb-4 text-2xl font-bold">Today's Trending</h1>
          <div className="flex gap-4 overflow-x-auto scrollbar-hide">
            {songsData.map((item) => (
              <Songs
                key={item.id}
                name={item.name}
                desc={item.desc}
                id={item.id}
                image={item.image}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default Home
