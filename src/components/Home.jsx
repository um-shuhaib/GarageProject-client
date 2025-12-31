import React from 'react'
import { Link } from 'react-router-dom'
function Home() {
  return (
    <div>
        <div className='container mt-5'>
            <table className='table table-bordered table-hover table-striped table-primary'>
                <thead>
                    <tr>
                        <th className='text-black'>Customer Name</th>
                        <th className='text-black'>Vehicle Number</th>
                        <th className='text-black'>Phone Number</th>
                        <th className='text-black'>Options</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td >Shuhaib</td>
                        <td >KL 10 ZZ 007</td>
                        <td >81359562548</td>
                        <td>
                            <Link to={"service"} className='btn btn-success'>Service</Link>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
  )
}

export default Home