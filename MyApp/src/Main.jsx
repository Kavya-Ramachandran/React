import React from 'react'

const Main = () => {
    return (
        <div>
            <input type="file" name="file" id="data" onChange={(e) => {
                const file = e.target.files[0];
                const formdata = new FormData();
                formdata.append("image", file)

                const option={
                    method:"POST",
                    body:formdata
                }

                fetch('http://localhost:3000/uploads',option)
            }} />
        </div>
    )
}

export default Main
