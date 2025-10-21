import React from 'react';
import { Modal, Button } from 'react-bootstrap';
import { QRCodeSVG } from 'qrcode.react'; // <-- UPDATE: Import QRCodeSVG specifically

const GenerateVisitorModal = ({ show, onHide, visitor }) => {
    if (!visitor) return null;

    const handlePrint = () => {
        const printWindow = window.open('', 'PRINT', 'height=600,width=800');
        printWindow.document.write('<html><head><title>Visitor Pass</title>');
        printWindow.document.write('<style>body { font-family: sans-serif; text-align: center; }</style>');
        printWindow.document.write('</head><body>');
        printWindow.document.write(`<h2>Visitor Pass: ${visitor.name}</h2>`);
        printWindow.document.write(document.getElementById('qr-code-container').innerHTML);
        printWindow.document.write(`<p>Valid until: ${new Date(visitor.validUntil).toLocaleString()}</p>`);
        printWindow.document.write('</body></html>');
        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
        printWindow.close();
    };

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton>
                <Modal.Title>Visitor QR Code Generated</Modal.Title>
            </Modal.Header>
            <Modal.Body className="text-center">
                <h4>{visitor.name}</h4>
                <p>Purpose: {visitor.purpose}</p>
                <div id="qr-code-container" className="my-3">
                    {/* UPDATE: Use the QRCodeSVG component */}
                    <QRCodeSVG value={visitor.qrCodeData} size={256} />
                </div>
                <p><strong>Valid Until:</strong> {new Date(visitor.validUntil).toLocaleString()}</p>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onHide}>
                    Close
                </Button>
                <Button variant="primary" onClick={handlePrint}>
                    Print Pass
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default GenerateVisitorModal;