import React from "react";
import { Table } from "react-bootstrap";

function Tabel (){

    const data2 = [
        { id: 1, nama_lengkap: "agil aliyanto",
                 nama_belakang: "yanto",
                 usernama: "agil" },
                 nama_palsu: "totok",
    ]
    
    return(
        <div style={{ width: "700px", marginLeft: "80%"}}>
            <h5>Materi Mapiping Tabel</h5>
            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>#</th>  
                        <th>nama mu</th>
                        <th>panggilan</th>
                        <th>username</th>
                        <th>nama palsu</th>

                    </tr>
                </thead>
                <tbody>
                    {data2.map((item) => (
                    <tr>
                        <td>{item.id}</td>
                        <td>{item.nama_lengkap}</td>
                        <td>{item.nama_belakang}</td>
                        <td>{item.username}</td>
                        <td>{item.nama_palsu}</td>
                    </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    )
}
export default Tabel 
