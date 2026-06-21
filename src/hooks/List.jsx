import React from 'react'

const List = () => {

    let a = ["mango", "banana", "apple", "orange"]

    let img = [
        { pic: "https://imgs.search.brave.com/57vK1Bowm0H-1O0Vbt_bNJPDye-ZOFtxEo40hcGXbAE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzE5LzMzLzA0Lzkw/LzM2MF9GXzE5MzMw/NDkwMjBfd3pPSHJs/T1g5TDk1dmxaSWVL/eXR6NWY1VlRhSk9I/TkcuanBn" },
        { pic: "https://imgs.search.brave.com/3JZtkkdYHftG3Z1XV-VX4cVn9GkWOsE4u73xp3cvLsY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDg5Mzcx/MjguanBn" }
    ]

    return (
        <>
            <h1>list</h1>

            {a.map((item, idx) => {
                return (
                    <>
                        <ul>
                            <li key={idx}>{item}</li>
                        </ul>
                    </>
                )
            })}


            <div>
                {img.map((item, idx) => {

                    return (
                        <>

                            <img src={item.pic} alt="" width={"500px"} />
                        </>
                    )
                })}
            </div>
        </>
    )
}
export default List