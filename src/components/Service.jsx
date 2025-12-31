import React from 'react'
import { Link } from 'react-router-dom'

function Service() {
  return (
    <div>
        <div className='container mt-5'>
            <table className='table table-bordered table-hover table-striped table-primary'>
                <thead>
                    <tr>
                        <th className='text-black'>Title</th>
                        <th className='text-black'>Description</th>
                        <th className='text-black'>Amount</th>
                        <th className='text-black'>Options</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td >Oil change</td>
                        <td >oil and fuel change</td>
                        <td >₹ 1764</td>
                        <td>
                            <Link to={"/service"} className='btn btn-success'>Option</Link>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
  )
}

export default Service