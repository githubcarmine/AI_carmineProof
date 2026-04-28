package com.infocamere.pnrr;

import org.springframework.stereotype.Service;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.NodeList;
import org.xml.sax.InputSource;

import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import java.io.StringReader;
import java.time.LocalDateTime;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class NewsService {

    private final NewsClient newsClient;
    private final NewsArticleRepository newsArticleRepository;

    public NewsService(NewsClient newsClient, NewsArticleRepository newsArticleRepository) {
        this.newsClient = newsClient;
        this.newsArticleRepository = newsArticleRepository;
    }

    public void aggregateNews() {
        String xmlData = newsClient.fetchNews();
        
        Set<String> existingUrls = newsArticleRepository.findAll().stream()
                .map(NewsArticle::getUrl)
                .collect(Collectors.toSet());

        List<NewsArticle> newArticles = new ArrayList<>();

        try {
            DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
            factory.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);
            factory.setFeature("http://xml.org/sax/features/external-general-entities", false);
            factory.setFeature("http://xml.org/sax/features/external-parameter-entities", false);
            factory.setXIncludeAware(false);
            factory.setExpandEntityReferences(false);

            DocumentBuilder builder = factory.newDocumentBuilder();
            Document doc = builder.parse(new InputSource(new StringReader(xmlData)));
            
            NodeList itemList = doc.getElementsByTagName("item");
            
            for (int i = 0; i < itemList.getLength(); i++) {
                Element item = (Element) itemList.item(i);
                String title = getTagValue("title", item);
                String url = getTagValue("link", item);
                String summary = getTagValue("description", item);
                String pubDate = getTagValue("pubDate", item);

                if (url != null && !existingUrls.contains(url)) {
                    NewsArticle article = new NewsArticle();
                    article.setTitle(title);
                    article.setSummary(summary != null ? summary.replaceAll("<[^>]*>", "") : "");
                    article.setUrl(url);
                    article.setSource("ANSA");
                    
                    if (pubDate != null) {
                        try {
                            ZonedDateTime zdt = ZonedDateTime.parse(pubDate, DateTimeFormatter.RFC_1123_DATE_TIME);
                            article.setPublishedAt(zdt.toLocalDateTime());
                        } catch (Exception ex) {
                            article.setPublishedAt(LocalDateTime.now());
                        }
                    } else {
                        article.setPublishedAt(LocalDateTime.now());
                    }
                    
                    newArticles.add(article);
                    existingUrls.add(url);
                }
            }
            
            if (!newArticles.isEmpty()) {
                newsArticleRepository.saveAll(newArticles);
            }
            
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    private String getTagValue(String tag, Element element) {
        NodeList nodeList = element.getElementsByTagName(tag);
        if (nodeList.getLength() > 0) {
            return nodeList.item(0).getTextContent();
        }
        return null;
    }
}
