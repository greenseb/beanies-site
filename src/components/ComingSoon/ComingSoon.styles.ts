import styled from "styled-components";

export const Page = styled.main`
  /* dvh: 100vh is taller than the visible area on phones while the browser toolbar shows */
  min-height: 100vh; min-height: 100dvh; padding: 24px;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 24px;
  text-align: center;
  img { width: 280px; max-width: 80%; height: auto; touch-action: manipulation; user-select: none; }
  h1 {
    font-family: ${({ theme }) => theme.fonts.display}; font-weight: 400;
    font-size: 32px; color: ${({ theme }) => theme.colors.accent};
  }
`;

export const UnlockForm = styled.form`
  display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 10px;
  label { flex-basis: 100%; font-size: 14px; color: ${({ theme }) => theme.colors.muted}; }
  input {
    min-height: 44px; padding: 0 12px; font: inherit; color: ${({ theme }) => theme.colors.text};
    background: ${({ theme }) => theme.colors.card}; border: 1px solid ${({ theme }) => theme.colors.fieldLine};
    border-radius: 8px;
  }
  button {
    min-height: 44px; padding: 0 20px; font: inherit; font-weight: 600; cursor: pointer;
    background: ${({ theme }) => theme.colors.accent}; color: ${({ theme }) => theme.colors.navy};
    border: 0; border-radius: 8px;
  }
  p { flex-basis: 100%; min-height: 1.6em; font-size: 15px; color: ${({ theme }) => theme.colors.error}; }
`;
