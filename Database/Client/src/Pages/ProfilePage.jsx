import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ArrowIcon from "../components/ArrowIcon.jsx";
import PageHero, { Eyebrow } from "../components/PageHero.jsx";
import ProfileImage from "../../images/Header images/landscape-puddle-water-grassy-field-with-dried-brown-trees-side.jpg"
import { getUserId } from "../utils/auth.js";
import { getUserInfo } from "../Helper/helperFunctions.js";
import "../css/ProjectCostGrid.css";
import RequestGrid from "./Sections/RequestGrid.jsx";


export default function ProfilePage() {

  //Used to retrive user information
  const userId = getUserId();
  const [profileUser, setProfileUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(userId));
  const [error, setError] = useState("");

  //Retrieve the current user
  useEffect(() => {
    return getUserInfo(userId,
      setProfileUser,
      setLoading,
      setError)
  }, [userId]);

  const userName = profileUser
    ? `${profileUser.u_first_name} ${profileUser.u_last_name}`.trim()
    : "Zowa user";
  const avatarInitial = profileUser?.u_first_name?.charAt(0).toUpperCase() || "Z";


  return (
    <>
      <PageHero
        eyebrow="My Profile"
        title={<>A good place<br />to start.</>}
        description="Welcome to the Zowa profile page. View and manage your account information and activities."
        image={ProfileImage}
      />
      <section className="profile-section profile-summary page-width">
        <div>
          <Eyebrow>YOUR PROFILE</Eyebrow>
          <h2>Built around<br /><span>good work.</span></h2>
        </div>
        <div className="profile-card">
          <span className="profile-avatar" aria-hidden="true">{avatarInitial}</span>
          <div>
            {loading ? (
              <p role="status">Loading profile...</p>
            ) : error ? (
              <p role="alert">{error}</p>
            ) : profileUser ? (
              <>
                <h1>Welcome {userName}</h1>
                <h3>Email: {profileUser.u_email}</h3>
                <h3>Phone: {profileUser.u_phone || "Not provided"}</h3>
                <h3>Role: {profileUser.u_role}</h3>
                <h3>Account Status: {profileUser.u_account_status}</h3>
                <Link className="text-link" to="/contact">Contact our team <ArrowIcon /></Link>
              </>
            ) : (
              <>
                <h3>You’re not signed in.</h3>
                <p>Sign in to view your account profile.</p>
                <Link className="text-link" to="/login">Sign in <ArrowIcon /></Link>
              </>
            )}
          </div>
        </div>
      </section>

      <RequestGrid />
    </>
  );
}
