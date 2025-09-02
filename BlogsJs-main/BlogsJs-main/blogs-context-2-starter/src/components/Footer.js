import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

function Footer(){
    const {page,totalPages,handlePageChange,posts} = useContext(AppContext);
    return(
        <div className='fixed bottom-0 w-full bg-white border-[3px] py-[10px]'>
            {posts.length >  0 &&
                <div>
                    <div className='w-[91%] max-w-[670px] mx-auto px-[5px] flex justify-between items-center'>
                        <div className='space-x-[15px]'>
                            {
                                page > 1 && 
                                <button 
                                        className='border-[2px] px-[18px] py-[5px] rounded-md'
                                        onClick={()=>handlePageChange(page-1)}>Previous</button>
                            }
                            {
                                page < totalPages &&
                                <button 
                                        className='border-[2px] px-[18px] py-[5px] rounded-md'
                                        onClick={()=> handlePageChange(page+1)}>Next</button>
                            }
                        </div>

                        <div>
                            <p className='text-[14px] font-bold'>Page {page} of {totalPages}</p>
                        </div>
                    </div>
                </div>
            }
        </div>
    )
}
export default Footer