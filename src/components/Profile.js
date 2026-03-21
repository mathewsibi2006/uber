import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const Profile = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")) || {});
    const [formData, setFormData] = useState({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        phone: user.phone || "",
        profilePicture: user.profilePicture || ""
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: "", text: "" });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: "", text: "" });

        try {
            const uid = user.id || user._id;
            const res = await api.patch(`/auth/profile/${uid}`, formData);

            // Update local storage and state
            const updatedUser = { ...user, ...res.data };
            localStorage.setItem("user", JSON.stringify(updatedUser));
            setUser(updatedUser);

            setMessage({ type: "success", text: "Profile updated successfully! ✨" });
            setTimeout(() => navigate("/user"), 2000);
        } catch (err) {
            console.error(err);
            setMessage({ type: "error", text: err.response?.data?.msg || "Failed to update profile" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>⚙️ Profile Settings</h2>
                <p style={styles.subtitle}>Update your personal information below.</p>

                {message.text && (
                    <div style={{
                        ...styles.alert,
                        backgroundColor: message.type === "success" ? "#e6f4ea" : "#fce8e6",
                        color: message.type === "success" ? "#1e7e34" : "#d93025"
                    }}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>First Name</label>
                        <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            style={styles.input}
                            required
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Last Name</label>
                        <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            style={styles.input}
                            required
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            style={styles.input}
                            required
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Profile Picture URL</label>
                        <input
                            type="text"
                            name="profilePicture"
                            value={formData.profilePicture}
                            onChange={handleChange}
                            placeholder="https://example.com/photo.jpg"
                            style={styles.input}
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Phone Number</label>
                        <input
                            type="text"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            style={styles.input}
                        />
                    </div>

                    <div style={styles.btnGroup}>
                        <button
                            type="button"
                            onClick={() => navigate("/user")}
                            style={styles.btnSecondary}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            style={styles.btnPrimary}
                        >
                            {loading ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const styles = {
    container: {
        maxWidth: "600px",
        margin: "60px auto",
        padding: "20px",
        fontFamily: "'Inter', sans-serif"
    },
    card: {
        backgroundColor: "#fff",
        padding: "40px",
        borderRadius: "20px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        border: "1px solid #f0f0f0"
    },
    title: {
        margin: "0 0 10px 0",
        fontSize: "1.8rem",
        color: "#1a1a1a",
        fontWeight: "800"
    },
    subtitle: {
        color: "#666",
        marginBottom: "30px",
        fontSize: "0.95rem"
    },
    form: {
        display: "flex",
        flexDirection: "column",
        gap: "20px"
    },
    inputGroup: {
        display: "flex",
        flexDirection: "column",
        gap: "8px"
    },
    label: {
        fontSize: "0.85rem",
        fontWeight: "600",
        color: "#444"
    },
    input: {
        padding: "12px 16px",
        borderRadius: "10px",
        border: "1px solid #ddd",
        fontSize: "1rem",
        transition: "border-color 0.2s",
        outline: "none"
    },
    btnGroup: {
        display: "flex",
        gap: "15px",
        marginTop: "10px"
    },
    btnPrimary: {
        flex: 2,
        padding: "14px",
        backgroundColor: "#276EF1",
        color: "#fff",
        border: "none",
        borderRadius: "12px",
        fontWeight: "700",
        fontSize: "1rem",
        cursor: "pointer",
        transition: "background 0.2s"
    },
    btnSecondary: {
        flex: 1,
        padding: "14px",
        backgroundColor: "#f1f3f4",
        color: "#5f6368",
        border: "none",
        borderRadius: "12px",
        fontWeight: "700",
        fontSize: "1rem",
        cursor: "pointer"
    },
    alert: {
        padding: "15px",
        borderRadius: "12px",
        marginBottom: "20px",
        fontSize: "0.9rem",
        fontWeight: "500",
        textAlign: "center"
    }
};

export default Profile;
