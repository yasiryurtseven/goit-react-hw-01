import css from "./Profile.module.css"; 


const Profile = ({ name, tag, location, image, stats}) => {
    return (
<div className={css.profile}>
  <div className={css.card}>
    <img
      className={css.avatar}
      src={image}
      alt="User avatar"
    />
    <p className={css.name}>{name}</p>
    <p className={css.tag}>@{tag}</p>
    <p className={css.location}>{location}</p>
  </div>

  <ul className= {css.statsList}>
    <li>
      <span className={css.statsLabel}> Followers</span>
      <span className={css.stats}>{stats.followers}</span>
    </li>
    <li>
      <span className={css.statsLabel}>Views</span>
      <span className={css.stats}>{stats.views}</span>
    </li>
    <li>
      <span className={css.statsLabel}>Likes</span>
      <span className={css.stats}>{stats.likes}</span>
    </li>
  </ul>
</div>

 
    )
}
export default Profile;