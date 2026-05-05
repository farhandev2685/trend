import axios from 'axios';
import { encodeJWT } from './jwtService';

const API_BASE_URL = "/api/";

const defaultPayload = {
  client: "1740025035189",
  domain_uid: "vRx6F/mRa6w+algDo4n43anZM8g7b8vuE3ubhbgXklY="
};

async function fetchDataFromAPI(endpoint, payload = {}) {
  try {
    const fullPayload = {
      ...defaultPayload,
      ...payload,
      exp: Math.floor(Date.now() / 1000) + 3600 // Token expiration (1 hour)
    };

    const jwt = encodeJWT(fullPayload);
    const url = `${API_BASE_URL}${endpoint}`;

    const response = await axios.post(url, fullPayload, {
      headers: {
        'Authorization': `Bearer ${jwt}`,
        'Content-Type': 'application/json'
      }
    });

    return response.data;
  } catch (error) {
    console.error(`API Error (${endpoint}):`, error);
    if (error.response) {
      console.error('Response data:', error.response.data);
      console.error('Response status:', error.response.status);
    }
    return null;
  }
}

export async function getCategories() {
  return await fetchDataFromAPI("categories.php", {
    client: "1740025035189",
    domain_uid: "vRx6F/mRa6w+algDo4n43anZM8g7b8vuE3ubhbgXklY="
  });
}

export async function getHomeFeed(pageNumber = 1, limit = 25) {
  return await fetchDataFromAPI("home_feed.php", {
    page_number: String(pageNumber),
    limit: String(limit)
  });
}

export async function getPost(slug) {
  return await fetchDataFromAPI("post_details.php", {
    post_slug: slug
  });
}

export async function searchPosts(searchType, keyword, page = 1, limit = 10) {
  return await fetchDataFromAPI("search.php", {
    search_type: searchType,
    keyword: keyword,
    page_number: String(page),
    limit: String(limit)
  });
}
