import React from "react";
import styled from "styled-components";
import Header from "../components/Header";
import Footer from "../components/Footer";
import MarkdownEditor from "../components/Editor";
import GlobalStyles from "../styles/GlobalStyles";

const Shell = styled.div`
  max-width: 1180px;
  margin: 0 auto;
  padding: var(--sp-6) var(--sp-4) var(--sp-6);

  @media (max-width: 640px) {
    padding: var(--sp-4) var(--sp-3);
  }
`;

const HomePage = () => (
  <>
    <GlobalStyles />
    <Shell>
      <Header />
      <main>
        <MarkdownEditor />
      </main>
      <Footer />
    </Shell>
  </>
);

export default HomePage;
