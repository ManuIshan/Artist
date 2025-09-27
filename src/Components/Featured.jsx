import React from 'react'
import FeaturedPosts from './Featured/FeaturedPosts'
import FeaturedWriters from './Featured/FeaturedWriters'
import Explore from './Featured/Explore'

function Featured() {
  return (
    <div>
      <FeaturedPosts/>
    <FeaturedWriters/>
    <Explore/>
    </div>
  )
}

export default Featured
