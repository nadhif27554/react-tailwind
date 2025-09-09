import React from "react";
import { Table } from "react-bootstrap";

function Tabel (){

    const data2 = [
        { id: 1, nama_lengkap: "asep sugianto", nama_belakang: "sugianto", usernama: "asep" },
        { id: 2, nama_lengkap: "bruno moreira suares", nama_belakang: "suares", usernama: "bruno" },
        { id: 3, nama_lengkap: "beckham putra", nama_belakang: "putra", usernama: "putra" },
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

                    </tr>
                </thead>
                <tbody>
                    {data2.map((item) => (
                    <tr>
                        <td>{item.id}</td>
                        <td>{item.nama_lengkap}</td>
                        <td>{item.nama_belakang}</td>
                        <td>{item.usernama}</td>
                    </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    )
}
export default Tabel 