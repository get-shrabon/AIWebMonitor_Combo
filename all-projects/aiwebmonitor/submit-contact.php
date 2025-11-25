<?php
// Prevent direct access
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: contact.html');
    exit();
}

// Configuration
$to_email = "mdomorfaruk.lu.cse@gmail.com";
$subject_prefix = "AIWebMonitor Contact Form - ";

// Security: Set headers to prevent email injection
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');

// Function to sanitize input
function sanitize_input($data)
{
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
    return $data;
}

// Function to validate email
function validate_email($email)
{
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}

// Initialize variables
$name = $email = $phone = $subject = $message = "";
$errors = [];

// Get and sanitize form data
if (isset($_POST['name'])) {
    $name = sanitize_input($_POST['name']);
    if (empty($name)) {
        $errors[] = "Name is required";
    }
}

if (isset($_POST['email'])) {
    $email = sanitize_input($_POST['email']);
    if (empty($email)) {
        $errors[] = "Email is required";
    } elseif (!validate_email($email)) {
        $errors[] = "Invalid email format";
    }
}

if (isset($_POST['phone'])) {
    $phone = sanitize_input($_POST['phone']);
}

if (isset($_POST['subject'])) {
    $subject = sanitize_input($_POST['subject']);
    if (empty($subject)) {
        $errors[] = "Subject is required";
    }
}

if (isset($_POST['message'])) {
    $message = sanitize_input($_POST['message']);
    if (empty($message)) {
        $errors[] = "Message is required";
    }
}

// Check if there are any errors
if (!empty($errors)) {
    // Redirect back with error message
    header('Location: contact.html?status=error&message=' . urlencode(implode(', ', $errors)));
    exit();
}

// Prepare email content
$email_subject = $subject_prefix . $subject;

$email_body = "You have received a new contact form submission from AIWebMonitor website.\n\n";
$email_body .= "Contact Details:\n";
$email_body .= "=====================================\n";
$email_body .= "Name: " . $name . "\n";
$email_body .= "Email: " . $email . "\n";
$email_body .= "Phone: " . (!empty($phone) ? $phone : "Not provided") . "\n";
$email_body .= "Subject: " . $subject . "\n";
$email_body .= "=====================================\n\n";
$email_body .= "Message:\n";
$email_body .= $message . "\n\n";
$email_body .= "=====================================\n";
$email_body .= "Submitted on: " . date('F j, Y, g:i a') . "\n";
$email_body .= "IP Address: " . $_SERVER['REMOTE_ADDR'] . "\n";

// Email headers
$headers = "From: AIWebMonitor <noreply@aiwebmonitor.com>\r\n";
$headers .= "Reply-To: " . $email . "\r\n";
$headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

// Additional headers for better deliverability
$additional_headers = "-f noreply@aiwebmonitor.com";

// Send email
$mail_sent = @mail($to_email, $email_subject, $email_body, $headers, $additional_headers);

if ($mail_sent) {
    // Success - redirect with success message
    header('Location: contact.html?status=success&message=' . urlencode('Thank you for contacting us! We will get back to you soon.'));
    exit();
} else {
    // Failed - redirect with error message
    header('Location: contact.html?status=error&message=' . urlencode('Sorry, there was an error sending your message. Please try again later or email us directly.'));
    exit();
}
