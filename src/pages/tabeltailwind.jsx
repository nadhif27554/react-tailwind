import React from "react";
import { Table } from "react-bootstrap";

function Tabel (){

    const data2 = [
        { id: 1, nama_lengkap: "asep sugianto", nama_belakang: "sugianto", usernama: "asep" },
        { id: 2, nama_lengkap: "bruno moreira", nama_belakang: "moreira", usernama: "bruno" },
        { id: 3, nama_lengkap: "beckham putra", nama_belakang: "putra", usernama: "putra" },
    ]
    return(
        
        <div className="grid grid-cols-3 gap-4">
            <div className="p-6">

            <h5>TABEL 1</h5>
            <Table striped bordered hover className="border border-gray-300...">
                <thead>
                    <tr>
                            <th class="border border-gray-300...">#</th>
                            <th class="border border-gray-300...">full name</th>
                            <th class="border border-gray-300...">lest name</th>
                            <th class="border border-gray-300...">username</th>
                        
                    </tr>
                </thead>
                <tbody>
                    {data2.map((item) => (
                        <tr>
                        <td class="border border-gray-300...">{item.id}</td>
                        <td class="border border-gray-300...">{item.nama_lengkap}</td>
                        <td class="border border-gray-300...">{item.nama_belakang}</td>
                        <td class="border border-gray-300...">{item.usernama}</td>
                    </tr>
                    ))}
                </tbody>
            </Table>
                    </div>
                  <div className="p-6">

            <h5>TABEL 2</h5>
            <Table striped bordered hover className="border border-gray-300...">
                <thead>
                    <tr>
                            <th class="border border-gray-300...">#</th>
                            <th class="border border-gray-300...">full name</th>
                            <th class="border border-gray-300...">lest name</th>
                            <th class="border border-gray-300...">username</th>
                        
                    </tr>
                </thead>
                <tbody>
                    {data2.map((item) => (
                        <tr>
                        <td class="border border-gray-300...">{item.id}</td>
                        <td class="border border-gray-300...">{item.nama_lengkap}</td>
                        <td class="border border-gray-300...">{item.nama_belakang}</td>
                        <td class="border border-gray-300...">{item.usernama}</td>
                    </tr>
                    ))}
                </tbody>
            </Table>
                    </div><div className="p-6">

            <h5>TABEL 3</h5>
            <Table striped bordered hover className="border border-gray-300...">
                <thead>
                    <tr>
                            <th class="border border-gray-300...">#</th>
                            <th class="border border-gray-300...">full name</th>
                            <th class="border border-gray-300...">lest name</th>
                            <th class="border border-gray-300...">username</th>
                        
                    </tr>
                </thead>
                <tbody>
                    {data2.map((item) => (
                        <tr>
                        <td class="border border-gray-300...">{item.id}</td>
                        <td class="border border-gray-300...">{item.nama_lengkap}</td>
                        <td class="border border-gray-300...">{item.nama_belakang}</td>
                        <td class="border border-gray-300...">{item.usernama}</td>
                    </tr>
                    ))}
                </tbody>
            </Table>
                    </div><div className="p-6">

            <h5>TABEL 4</h5>
            <Table striped bordered hover className="border border-gray-300...">
                <thead>
                    <tr>
                            <th class="border border-gray-300...">#</th>
                            <th class="border border-gray-300...">full name</th>
                            <th class="border border-gray-300...">lest name</th>
                            <th class="border border-gray-300...">username</th>
                        
                    </tr>
                </thead>
                <tbody>
                    {data2.map((item) => (
                        <tr>
                        <td class="border border-gray-300...">{item.id}</td>
                        <td class="border border-gray-300...">{item.nama_lengkap}</td>
                        <td class="border border-gray-300...">{item.nama_belakang}</td>
                        <td class="border border-gray-300...">{item.usernama}</td>
                    </tr>
                    ))}
                </tbody>
            </Table>
                    </div><div className="p-6">

            <h5>TABEL 5</h5>
            <Table striped bordered hover className="border border-gray-300...">
                <thead>
                    <tr>
                            <th class="border border-gray-300...">#</th>
                            <th class="border border-gray-300...">full name</th>
                            <th class="border border-gray-300...">lest name</th>
                            <th class="border border-gray-300...">username</th>
                        
                    </tr>
                </thead>
                <tbody>
                    {data2.map((item) => (
                        <tr>
                        <td class="border border-gray-300...">{item.id}</td>
                        <td class="border border-gray-300...">{item.nama_lengkap}</td>
                        <td class="border border-gray-300...">{item.nama_belakang}</td>
                        <td class="border border-gray-300...">{item.usernama}</td>
                    </tr>
                    ))}
                </tbody>
            </Table>
                    </div>  
        </div>

        
    )
}


export default Tabel 