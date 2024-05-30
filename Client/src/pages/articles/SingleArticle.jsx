import React, { useState, useEffect, useRef } from 'react';

function SingleArticle({ article }) {

  return (
    <>
      <h3>{article.title}</h3>
      <p>{article.content}</p>

    </>
  );
}

export default SingleArticle;
