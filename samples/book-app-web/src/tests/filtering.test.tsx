import { describe, expect, it } from "vitest";
import { filterBooks, type BookFiltersState } from "../App";
import { books } from "../data/books";

const defaultFilters: BookFiltersState = {
  searchTerm: "",
  selectedGenre: "all",
  readingStatus: "all"
};

describe("filterBooks", () => {
  it("matches title and author searches without depending on letter case", () => {
    const results = filterBooks(books, {
      ...defaultFilters,
      searchTerm: "hobbit"
    });

    expect(results.map((book) => book.title)).toEqual(["The Hobbit"]);
  });

  it("returns the same results for uppercase and lowercase searches", () => {
    const search = (searchTerm: string) =>
      filterBooks(books, { ...defaultFilters, searchTerm }).map((book) => book.title);

    expect(search("HOBBIT")).toEqual(search("hobbit"));
    expect(search("hobbit")).not.toHaveLength(0);

    const author = books[0].author;
    expect(search(author.toUpperCase())).toEqual(search(author.toLowerCase()));
    expect(search(author.toLowerCase())).not.toHaveLength(0);
  });

  it("filters by genre and reading status together", () => {
    const results = filterBooks(books, {
      ...defaultFilters,
      selectedGenre: "Fantasy",
      readingStatus: "unread"
    });

    expect(results.map((book) => book.title)).toEqual(["The Night Circus"]);
  });
});
