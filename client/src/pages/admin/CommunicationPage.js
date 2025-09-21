const CommunicationPage = () => (
  <div>
    <h2>Send Admission Updates</h2>
    <form>
      <input type="email" placeholder="Recipient Email" />
      <textarea placeholder="Message" rows="5"></textarea>
      <button type="submit">Send Email</button>
    </form>
  </div>
);
export default CommunicationPage;