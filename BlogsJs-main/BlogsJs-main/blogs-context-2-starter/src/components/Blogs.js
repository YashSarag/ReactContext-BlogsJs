import Reaxct from 'react';
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import Card from './Card';
function Blogs(){
    const {posts} = useContext(AppContext)
    return(
        <div className='w-[91%] max-w-[670px] mx-auto mt-[20px] mb-[100px]'>
            {
                posts.map((post)=>(<Card key={post.id} post = {post}/>))
            }
        </div>
    )
}
export default Blogs;