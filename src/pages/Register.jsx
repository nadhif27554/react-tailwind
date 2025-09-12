import { useState } from "react";
import { Link } from "react-router-dom";


function Register() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.praventDefault();
        console.log('Register data', formData);
        alert('simulasi Pendaftaran Berhasil!');
    };

    return (
        <div className="flex items-center juslify-center min-h-screen bg-gray-100 ml-120">
            <div className="bg-white p-8 rouded-ig shadow-md w-full max-w-sm">
                <h1 className="text-2x1 font-bold text-center mb-6">Register</h1>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
                            Nama
                        </label>
                        <input
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700
                        leading-tight focus:outline-none focus:shadow-outline"
                        id="name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Masukkan Nama Anda"
                        required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                            Email 
                        </label>
                        <input
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700
                        leading-tight focus:outline-none focus:shadow-outline"
                        id="email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Masukkan email Anda"
                        required
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="Password">
                            Password
                        </label>
                        <input
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700
                        leading-tight focus:outline-none focus:shadow-outline"
                        id="Password"
                        type="Password"
                        name="Password"
                        value={formData.Password}
                        onChange={handleChange}
                        placeholder="Masukkan Password Anda"
                        required
                        />
                        </div>
                        <div className="flex items-center juslify-between">
                <button
                className="bg-blue-500 hover:bg-blue-700 text-white
                font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                type="submit"
                >
                    Daftar
                </button>
                <Link to="/login" className="inline-block align-baseline
                font-bold text-sm text-blue-500 hover:text-blue-800 ml-10">
                    Sebelum punya akun? masuk 
                    </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Register;