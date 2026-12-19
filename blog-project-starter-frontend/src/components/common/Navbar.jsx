
import React from 'react';
import "./Navbar.css";
import { Link, useNavigate } from 'react-router-dom';
import { signOut } from "firebase/auth";
import { auth } from "../../config/firebase";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
    const navigate = useNavigate();
    const { user, loading } = useAuth();

    const handleLogout = async () => {
        try {
            await signOut(auth);
            navigate("/login");
        } catch (error) {
            console.error("Logout Error:", error);
            alert("Unable to logout. Please try again.");
        }
    };

    return (
        <div className='py-5 flex justify-between items-center'>
            <h2 className='text-2xl font-bold'>Personal</h2>

            <div className='flex items-center'>
                <Link className='list-none px-5' to="/home">
                    Home
                </Link>

                <Link className='list-none px-5' to="/blogs">
                    Blogs
                </Link>

                <Link className='list-none px-5' to="/home">
                    About
                </Link>

                {!loading && (
                    user ? (
                        <div className="flex items-center gap-4">
                            <span className="text-sm text-gray-700">
                                {user.email}
                            </span>

                            <button
                                className="button-style"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <>
                            <button
                                className="button-style"
                                onClick={() => navigate("/login")}
                            >
                                Login
                            </button>

                            <button
                                className="button-style ml-3"
                                onClick={() => navigate("/signup")}
                            >
                                Sign Up
                            </button>
                        </>
                    )
                )}
            </div>
        </div>
    );
}

export default Navbar;
