import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import PageHeader from '../components/common/PageHeader';
import ProfileDetailsForm from '../components/profile/ProfileDetailsForm';
import ChangePasswordForm from '../components/profile/ChangePasswordForm';
import useAuth from '../hooks/useAuth';

const ProfileSettingsPage = () => {
    const { username } = useAuth();

    return (
        <Container fluid>
            <PageHeader title="Profile Settings" subtitle="Manage your personal information and security" />
            <Row>
                <Col md={6} className="mb-4">
                    <ProfileDetailsForm currentUser={{ username }} />
                </Col>
                <Col md={6} className="mb-4">
                    <ChangePasswordForm />
                </Col>
            </Row>
        </Container>
    );
};

export default ProfileSettingsPage;