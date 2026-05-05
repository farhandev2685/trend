# SearchPage Test Cases

## Overview
This document provides comprehensive test cases for the SearchPage component to ensure all functionality works as expected.

## Test Environment Setup

### Prerequisites
- React application running on `localhost:5173`
- SearchPage accessible at `/search`
- Search API endpoint available at `/api/search.php`
- Test data available in the database

### Test Data Preparation
Ensure the following types of articles exist in the database:
- Articles with titles containing "music"
- Articles with titles containing "fashion"
- Articles with titles containing "technology"
- Articles with brief descriptions
- Articles with publication dates
- Articles with banner images

## Test Cases

## 1. Initial State Tests

### 1.1 Page Load Without Search Query
**Test Steps:**
1. Navigate to `http://localhost:5173/search`
2. Verify page loads without errors
3. Check that initial state is displayed

**Expected Results:**
- ✅ Page loads without JavaScript errors
- ✅ Search title "Search" is displayed
- ✅ Search form is visible
- ✅ "Enter a search term" message is shown
- ✅ No search results are displayed
- ✅ URL is `/search` (no query parameters)

### 1.2 Page Load With Empty Search Query
**Test Steps:**
1. Navigate to `http://localhost:5173/search?q=`
2. Verify page loads without errors
3. Check that initial state is displayed

**Expected Results:**
- ✅ Page loads without JavaScript errors
- ✅ Search form is visible with empty input
- ✅ "Enter a search term" message is shown
- ✅ No search results are displayed

## 2. Search Form Functionality Tests

### 2.1 Basic Search Input
**Test Steps:**
1. Type "music" in the search input
2. Verify input value updates
3. Click the Search button
4. Verify URL updates to include search query

**Expected Results:**
- ✅ Input field shows "music"
- ✅ Search button is clickable
- ✅ URL changes to `/search?q=music`
- ✅ Loading state shows "Searching..."
- ✅ Search results appear after loading

### 2.2 Search Form Validation
**Test Steps:**
1. Type only spaces in the search input
2. Click the Search button
3. Verify no search is performed

**Expected Results:**
- ✅ No API call is made (skip parameter works)
- ✅ Initial state remains visible
- ✅ URL does not change
- ✅ No loading state appears

### 2.3 Search Form Submission on Enter Key
**Test Steps:**
1. Type "fashion" in the search input
2. Press Enter key instead of clicking button
3. Verify search is performed

**Expected Results:**
- ✅ Form submission works with Enter key
- ✅ URL changes to `/search?q=fashion`
- ✅ Loading state appears
- ✅ Search results appear

### 2.4 Search Input Persistence
**Test Steps:**
1. Type "technology" in the search input
2. Navigate to another page
3. Navigate back to search page
4. Verify input value persists

**Expected Results:**
- ✅ Input field still shows "technology"
- ✅ Search results are still displayed
- ✅ URL remains `/search?q=technology`

## 3. Search Results Tests

### 3.1 Valid Search With Results
**Test Steps:**
1. Search for a term that should have results (e.g., "music")
2. Wait for results to load
3. Verify results are displayed

**Expected Results:**
- ✅ Results count shows "Found X results for 'music'"
- ✅ Search results list appears
- ✅ Each result shows: image, title, brief, date
- ✅ Results are clickable links to articles
- ✅ Pagination appears if more than 10 results

### 3.2 Search With No Results
**Test Steps:**
1. Search for a term that should have no results (e.g., "xyz123nonexistent")
2. Wait for loading to complete
3. Verify no results state is displayed

**Expected Results:**
- ✅ Results count shows "Found 0 results for 'xyz123nonexistent'"
- ✅ "No results found" message appears
- ✅ Helpful suggestion message is shown
- ✅ No pagination is displayed

### 3.3 Search Results Display
**Test Steps:**
1. Search for a term with results
2. Verify each search result card
3. Check image loading
4. Verify title and brief text
5. Check publication date
6. Test hover effects

**Expected Results:**
- ✅ Each result has proper card structure
- ✅ Images load with proper aspect ratio
- ✅ Titles are truncated with line-clamp (2 lines)
- ✅ Brief descriptions are truncated (2 lines)
- ✅ Publication dates are formatted correctly
- ✅ Hover effects show shadow on cards
- ✅ Cards are clickable links

### 3.4 Search Results Linking
**Test Steps:**
1. Search for a term with results
2. Click on a search result
3. Verify navigation to article page
4. Verify article page loads correctly

**Expected Results:**
- ✅ Navigation to article page works
- ✅ Article page loads with full content
- ✅ URL changes to `/article/[slug]`
- ✅ No errors in console

## 4. Pagination Tests

### 4.1 Pagination With Few Pages (≤5 pages)
**Test Steps:**
1. Search for a term with 20-30 results
2. Verify pagination appears
3. Test each page number
4. Verify URL updates

**Expected Results:**
- ✅ Pagination shows all page numbers (1-5)
- ✅ No ellipsis appears
- ✅ Current page is highlighted
- ✅ URL updates to `/search?q=keyword&page=N`
- ✅ Each page shows different results

### 4.2 Pagination With Many Pages (>5 pages)
**Test Steps:**
1. Search for a term with 60+ results
2. Verify pagination appears
3. Check page numbers display
4. Test ellipsis functionality
5. Test first and last page buttons

**Expected Results:**
- ✅ Shows page 1, ellipsis, current pages, ellipsis, last page
- ✅ Current page range (±2 pages) is visible
- ✅ First page (1) is always visible
- ✅ Last page is always visible
- ✅ Ellipsis appears when pages are skipped

### 4.3 Pagination Navigation
**Test Steps:**
1. Search for a term with multiple pages
2. Click on page 3
3. Click on page 1
4. Click on last page
5. Verify URL and content updates

**Expected Results:**
- ✅ URL updates correctly for each page
- ✅ Content changes to show correct results
- ✅ Page 3 shows results 21-30
- ✅ Page 1 shows results 1-10
- ✅ Last page shows final results
- ✅ Smooth scroll to top on page change

### 4.4 Pagination URL Persistence
**Test Steps:**
1. Navigate to page 3 of search results
2. Refresh the browser page
3. Verify page and results remain

**Expected Results:**
- ✅ Page remains on page 3
- ✅ Same results are displayed
- ✅ URL remains `/search?q=keyword&page=3`
- ✅ No loading state appears

## 5. URL Parameter Tests

### 5.1 Direct URL with Search Query
**Test Steps:**
1. Navigate directly to `http://localhost:5173/search?q=fashion`
2. Verify page loads with search results
3. Verify search form has search term

**Expected Results:**
- ✅ Page loads without errors
- ✅ Search input shows "fashion"
- ✅ Search results for "fashion" appear
- ✅ Results count is displayed

### 5.2 Direct URL with Page Number
**Test Steps:**
1. Navigate directly to `http://localhost:5173/search?q=music&page=2`
2. Verify page loads with specific page
3. Verify correct results are shown

**Expected Results:**
- ✅ Page loads without errors
- ✅ Search input shows "music"
- ✅ Page 2 results are displayed
- ✅ Page 2 is highlighted in pagination
- ✅ URL remains `/search?q=music&page=2`

### 5.3 Direct URL with Invalid Parameters
**Test Steps:**
1. Navigate to `http://localhost:5173/search?q=invalid&page=abc`
2. Verify error handling
3. Check for graceful fallback

**Expected Results:**
- ✅ Page loads without crashing
- ✅ Search input shows "invalid"
- ✅ No results found state appears
- ✅ No JavaScript errors

## 6. Error Handling Tests

### 6.1 API Error Handling
**Test Steps:**
1. Mock API failure (if possible)
2. Search for any term
3. Verify error state

**Expected Results:**
- ✅ Loading state appears
- ✅ Error message is user-friendly
- ✅ Page doesn't crash
- ✅ User can try searching again

### 6.2 Network Error Handling
**Test Steps:**
1. Disconnect network (if possible)
2. Try searching
3. Verify error handling

**Expected Results:**
- ✅ Loading state appears
- ✅ Error message shown
- ✅ Page remains functional

### 6.3 Empty Results Handling
**Test Steps:**
1. Search for term with no results
2. Verify empty state display
3. Test helpful suggestions

**Expected Results:**
- ✅ "No results found" message appears
- ✅ Helpful suggestion message
- ✅ User can try different keywords
- ✅ Back to initial state possible

## 7. Responsive Design Tests

### 7.1 Mobile View (< 768px)
**Test Steps:**
1. Set browser width to 375px
2. Test search form layout
3. Test results layout
4. Test pagination layout

**Expected Results:**
- ✅ Search form is stacked vertically
- ✅ Search input takes full width
- ✅ Search button takes full width
- ✅ Results are stacked vertically
- ✅ Images are 150px height
- ✅ Pagination buttons are smaller

### 7.2 Tablet View (768px - 1023px)
**Test Steps:**
1. Set browser width to 800px
2. Test search form layout
3. Test results layout
4. Test image sizes

**Expected Results:**
- ✅ Search form is horizontal
- ✅ Results use 2-column grid
- ✅ Images are 160px height
- ✅ Cards have proper spacing

### 7.3 Desktop View (>1024px)
**Test Steps:**
1. Set browser width to 1200px
2. Test search form layout
3. Test results layout
4. Test image sizes

**Expected Results:**
- ✅ Search form is horizontal with proper spacing
- ✅ Results use 2-column grid
- ✅ Images are 160px height (fixed width 240px column)
- ✅ Cards have proper spacing

## 8. Accessibility Tests

### 8.1 Keyboard Navigation
**Test Steps:**
1. Tab to search input
2. Type search term
3. Tab to search button
4. Press Enter to submit
5. Navigate through results with Tab
6. Navigate through pagination with Tab
7. Press Enter on page numbers

**Expected Results:**
- ✅ All interactive elements receive focus
- ✅ Focus indicators are visible
- ✅ Keyboard navigation works throughout
- ✅ Screen reader announces content properly

### 8.2 Screen Reader Compatibility
**Test Steps:**
1. Enable screen reader
2. Navigate to search page
3. Test search form announcement
4. Test results announcement
5. Test pagination announcement

**Expected Results:**
- ✅ Page title is announced
- ✅ Search form is properly labeled
- ✅ Results count is announced
- ✅ Article titles are announced
- ✅ Pagination controls are announced

### 8.3 Focus Management
**Test Steps:**
1. Focus search input
2. Verify focus outline is visible
3. Focus search button
4. Verify focus outline is visible
5. Focus pagination buttons
6. Verify focus outlines are visible

**Expected Results:**
- ✅ Focus outlines are visible and clear
- ✅ Focus follows logical tab order
- ✅ Focus styles are consistent
- ✅ No focus traps exist

## 9. Performance Tests

### 9.1 Search Performance
**Test Steps:**
1. Search for a term with many results
2. Time the search request
3. Verify response time is reasonable (< 3 seconds)
4. Test multiple rapid searches

**Expected Results:**
- ✅ Search requests complete in reasonable time
- ✅ No significant delays in UI
- ✅ Loading states provide feedback
- ✅ Rapid searches work properly

### 9.2 Pagination Performance
**Test Steps:**
1. Search for a term with many pages
2. Navigate between pages
3. Verify page changes are instant
4. Test smooth scroll to top

**Expected Results:**
- ✅ Page changes are instant
- ✅ Smooth scroll to top works
- ✅ No loading state between pages
- ✅ URL updates immediately

### 9.3 Image Loading Performance
**Test Steps:**
1. Search for terms with results
2. Monitor image loading
3. Verify images load progressively
4. Test lazy loading (if implemented)

**Expected Results:**
- ✅ Images load without layout shifts
- ✅ Images have proper aspect ratios
- ✅ Images load from appropriate sizes
- ✅ No broken image icons

## 10. Browser Compatibility Tests

### 10.1 Chrome Browser
**Test Steps:**
1. Test all functionality in Chrome
2. Verify search works
3. Test pagination works
4. Test responsive design

**Expected Results:**
- ✅ All features work as expected
- ✅ No browser-specific issues
- ✅ Responsive design works
- ✅ Performance is good

### 10.2 Firefox Browser
**Test Steps:**
1. Test all functionality in Firefox
2. Verify search works
3. Test pagination works
4. Test responsive design

**Expected Results:**
- ✅ All features work as expected
- ✅ No browser-specific issues
- ✅ Responsive design works
- ✅ Performance is good

### 10.3 Safari Browser
**Test Steps:**
1. Test all functionality in Safari
2. Verify search works
3. Test pagination works
4. Test responsive design

**Expected Results:**
- ✅ All features work as expected
- ✅ No browser-specific issues
- ✅ Responsive design works
- ✅ Performance is good

## 11. Edge Cases Tests

### 11.1 Special Characters in Search
**Test Steps:**
1. Search for terms with special characters (@, #, $, %, etc.)
2. Search for terms with quotes (", ')
3. Search for terms with hyphens
4. Search for terms with numbers

**Expected Results:**
- ✅ Special characters are handled properly
- ✅ Quotes are handled correctly
- ✅ Hyphens work in search
- ✅ Numbers are searchable

### 11.2 Case Sensitivity
**Test Steps:**
1. Search for "Music" (capitalized)
2. Search for "music" (lowercase)
3. Search for "MUSIC" (all caps)
4. Compare results

**Expected Results:**
- ✅ Search is case-insensitive
- ✅ All variations return same results
- ✅ Results count is consistent
- ✅ No case-related errors

### 11.3 Empty and Whitespace
**Test Steps:**
1. Search for "   " (spaces only)
2. Search for "\t\n" (tab and newline)
3. Search for null/undefined values
4. Search for very long strings

**Expected Results:**
- ✅ Empty searches are ignored
- ✅ Whitespace-only searches are ignored
- ✅ Invalid inputs are handled gracefully
- ✅ Very long searches work if valid

### 11.4 Unicode and International Characters
**Test Steps:**
1. Search for terms with Unicode characters
2. Search for accented characters
3. Search for international terms
4. Search for emojis

**Expected Results:**
- ✅ Unicode characters are handled properly
- ✅ Accented characters work
- ✅ International terms are searchable
- ✅ Emojis are handled (if supported)

## 12. Integration Tests

### 12.1 Header Navigation Integration
**Test Steps:**
1. Use search from header (if implemented)
2. Verify navigation to search page
3. Test search functionality
4. Test navigation back

**Expected Results:**
- ✅ Header search navigation works
- ✅ URL updates correctly
- ✅ Search page loads properly
- ✅ Back navigation works

### 12.2 Footer Integration
**Test Steps:**
1. Search for results
2. Navigate to article page
3. Verify footer is present
4. Test footer links

**Expected Results:**
- ✅ Footer is present on search page
- ✅ Footer links work properly
- ✅ Footer styling is consistent
- ✅ No layout conflicts

### 12.3 Breadcrumb Integration
**Test Steps:**
1. Navigate from search to article
2. Verify breadcrumbs work
3. Navigate back to search
4. Verify search context is maintained

**Expected Results:**
- ✅ Breadcrumbs show proper navigation path
- ✅ Search context is maintained when possible
- ✅ Back navigation works
- ✅ URL updates correctly

## 13. Data Validation Tests

### 13.1 Search Input Validation
**Test Steps:**
1. Test with very long search strings
2. Test with HTML injection attempts
3. Test with script injection attempts
4. Test with SQL injection attempts

**Expected Results:**
- ✅ Long strings are handled gracefully
- ✅ HTML is properly escaped
- ✅ Scripts are not executed
- ✅ SQL is properly escaped

### 13.2 URL Parameter Validation
**Page Parameters:**
- `q` - Search query string
- `page` - Page number

**Test Steps:**
1. Test with negative page numbers
2. Test with non-numeric page numbers
3. Test with very large page numbers
4. Test with invalid page numbers

**Expected Results:**
- ✅ Negative pages default to page 1
- ✅ Non-numeric pages default to page 1
- ✅ Very large pages are handled gracefully
- ✅ Invalid pages default to page 1

### 13.3 Response Data Validation
**Test Steps:**
1. Test with malformed API responses
2. Test with missing data fields
3. Test with null values
4. Test with incorrect data types

**Expected Results:**
- ✅ Malformed responses are handled gracefully
- ✅ Missing fields use fallbacks
- ✅ Null values use defaults
- ✅ Incorrect types are converted

## 14. User Experience Tests

### 14.1 Search Flow Usability
**Test Steps:**
1. Navigate to search page
2. Enter search term
3. View results
4. Navigate through pages
5. Click on result

**Expected Results:**
- ✅ Search flow is intuitive
- ✅ Clear visual feedback at each step
- ✅ Progress indicators are present
- ✅ Navigation is straightforward

### 14.2 Error Recovery
**Test Steps:**
1. Search for term with no results
2. Try different search terms
3. Test error messages
4. Test recovery options

**Expected Results:**
- ✅ Error messages are helpful
- ✅ Recovery options are clear
- ✅ User can easily try again
- ✅ No dead ends occur

### 14.3 Performance Perception
**Test Steps:**
1. Time search request speed
2. Time page navigation speed
3. Test perceived performance
4. Test loading states

**Expected Results:**
- ✅ Search feels fast (< 2 seconds)
- ✅ Page navigation is instant
- ✅ Loading states provide feedback
- ✅ Overall performance is good

## Test Automation

### Automated Test Scenarios
```javascript
// Example Jest test cases
describe('SearchPage', () => {
  test('renders initial state', () => {
    render(<SearchPage />);
    expect(screen.getByText('Search')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Search articles...')).toBeInTheDocument();
    expect(screen.getByText('Enter a search term')).toBeInTheDocument();
  });

  test('handles search input', () => {
    render(<SearchPage />);
    const input = screen.getByPlaceholderText('Search articles...');
    const button = screen.getByText('Search');
    
    fireEvent.change(input, { target: { value: 'music' } });
    expect(input.value).toBe('music');
    
    fireEvent.click(button);
    expect(screen.getByText('Searching...')).toBeInTheDocument();
  });

  test('displays search results', async () => {
    render(<SearchPage />);
    
    // Mock search API
    jest.spy(searchApi, 'useSearchPostsQuery').mockReturnValue({
      data: mockSearchResults,
      total_post_count: 25
    });

    // Navigate with search query
    window.history.pushState({}, '', '/search?q=music');
    
    await waitFor(() => {
      expect(screen.getByText('Found 25 results for \"music\"')).toBeInTheDocument();
      expect(screen.getAllByRole('link')).toHaveLength(10);
    });
  });
});
```

### Manual Test Checklist
- [ ] Initial state displays correctly
- [ ] Search form works with button
- [ ] Search form works with Enter key
- [ ] URL parameters work correctly
- [ ] Search results display correctly
- [ ] Empty state displays correctly
- [ ] Pagination works correctly
- [ ] Responsive design works on all devices
- [ ] Keyboard navigation works
- [ ] Error handling works gracefully
- [ ] Performance is acceptable

## Bug Scenarios

### Known Issues to Watch For
1. **Search Input Focus:** Ensure focus management works correctly
2. **URL Encoding:** Verify special characters are properly encoded
3. **API Rate Limiting:** Handle potential API rate limiting
4. **Image Loading:** Ensure images load without layout shifts
5. **Pagination Edge Cases:** Test with very large page numbers

### Regression Tests
- [ ] Previous search queries persist correctly
- [ ] Page refresh maintains search state
- [ ] Browser back/forward works correctly
- [ ] Multiple searches work in sequence
- [ ] Search form state is preserved

## Conclusion

This comprehensive test suite ensures the SearchPage component works correctly across all scenarios and provides a reliable search experience for users. Regular testing should be performed to maintain quality as the application evolves.
