import React, { useState } from 'react';
import {
  ScrollView,
  View,
  StyleSheet,
  TouchableOpacity,
  Alert
} from 'react-native';
import {
  Text,
  Card,
  Avatar,
  Button,
  TextInput,
  Modal,
  Portal,
  IconButton,
  Divider
} from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { COLORS } from '../constants/colors';

const CommunityScreen = () => {
  const { t } = useTranslation();
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [postContent, setPostContent] = useState('');
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: 'Farmer Kumar',
      content: 'Has anyone tried the new pest control method using neem oil? Looking for feedback from the community.',
      time: '2h ago',
      likes: 5,
      liked: false,
      comments: 3,
      avatar: 'FK',
      color: '#4CAF50',
      tag: 'Pest Control',
    },
    {
      id: 2,
      author: 'Agri Expert',
      content: 'Tips for managing water during summer: 1) Use drip irrigation 2) Mulch your soil 3) Water early morning 4) Rainwater harvesting.',
      time: '5h ago',
      likes: 12,
      liked: false,
      comments: 7,
      avatar: 'AE',
      color: '#2196F3',
      tag: 'Water Management',
    },
    {
      id: 3,
      author: 'Gurpreet Singh',
      content: 'Wheat prices are rising this season! Current rate is ₹2,150 per quintal in Ludhiana Mandi.',
      time: '1d ago',
      likes: 8,
      liked: false,
      comments: 4,
      avatar: 'GS',
      color: '#FF9800',
      tag: 'Market Update',
    },
  ]);

  const handleCreatePost = () => {
    if (!postContent.trim()) return;

    const newPost = {
      id: Date.now(),
      author: 'You',
      content: postContent.trim(),
      time: 'Just now',
      likes: 0,
      liked: false,
      comments: 0,
      avatar: 'Yo',
      color: COLORS.govPurple,
      tag: 'General',
    };

    setPosts([newPost, ...posts]);
    setPostContent('');
    setShowCreatePost(false);
  };

  const handleLike = (postId) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          likes: post.liked ? post.likes - 1 : post.likes + 1,
          liked: !post.liked,
        };
      }
      return post;
    }));
  };

  const handleComment = (post) => {
    Alert.alert(
      'Comments',
      `Comments for "${post.content.substring(0, 40)}..."`,
      [{ text: 'Close' }]
    );
  };

  const getTagColor = (tag) => {
    switch (tag) {
      case 'Pest Control': return COLORS.pestRed;
      case 'Water Management': return COLORS.info;
      case 'Market Update': return COLORS.warning;
      default: return COLORS.textSecondary;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Avatar.Icon
          size={60}
          icon="account-group"
          style={styles.headerIcon}
          color={COLORS.surface}
        />
        <Text variant="headlineMedium" style={styles.headerText}>
          {t('community')}
        </Text>
        <Text variant="bodyMedium" style={styles.headerSubtitle}>
          किसान समुदाय • Connect with fellow farmers
        </Text>
      </View>

      <TouchableOpacity
        style={styles.createPostButton}
        onPress={() => setShowCreatePost(true)}
      >
        <Avatar.Text size={36} label="Yo" style={styles.createAvatar} />
        <Text variant="bodyMedium" style={styles.createPlaceholder}>
          Share your farming experience...
        </Text>
        <IconButton icon="plus-circle" size={24} iconColor={COLORS.primary} />
      </TouchableOpacity>

      <ScrollView
        style={styles.feed}
        showsVerticalScrollIndicator={false}
      >
        {posts.map((post) => (
          <Card key={post.id} style={styles.postCard}>
            <Card.Content style={styles.postContent}>
              <View style={styles.postHeader}>
                <View style={styles.authorRow}>
                  <Avatar.Text
                    size={44}
                    label={post.avatar}
                    style={{ backgroundColor: post.color + '20' }}
                    labelStyle={{ color: post.color, fontWeight: 'bold', fontSize: 16 }}
                  />
                  <View style={styles.authorInfo}>
                    <Text variant="titleSmall" style={styles.authorName}>
                      {post.author}
                    </Text>
                    <Text variant="bodySmall" style={styles.postTime}>
                      {post.time}
                    </Text>
                  </View>
                </View>
                <View style={[styles.tagChip, { backgroundColor: getTagColor(post.tag) + '15' }]}>
                  <Text style={[styles.tagText, { color: getTagColor(post.tag) }]}>
                    {post.tag}
                  </Text>
                </View>
              </View>

              <Text variant="bodyMedium" style={styles.postBody}>
                {post.content}
              </Text>

              <Divider style={styles.postDivider} />

              <View style={styles.postActions}>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => handleLike(post)}
                >
                  <MaterialCommunityIcons
                    name={post.liked ? 'thumb-up' : 'thumb-up-outline'}
                    size={20}
                    color={post.liked ? COLORS.primary : COLORS.textSecondary}
                  />
                  <Text
                    style={[
                      styles.actionText,
                      post.liked && { color: COLORS.primary, fontWeight: 'bold' }
                    ]}
                  >
                    {post.likes} {post.likes === 1 ? 'Like' : 'Likes'}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => handleComment(post)}
                >
                  <MaterialCommunityIcons
                    name="comment-outline"
                    size={20}
                    color={COLORS.textSecondary}
                  />
                  <Text style={styles.actionText}>
                    {post.comments} {post.comments === 1 ? 'Comment' : 'Comments'}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton}>
                  <MaterialCommunityIcons
                    name="share-outline"
                    size={20}
                    color={COLORS.textSecondary}
                  />
                  <Text style={styles.actionText}>Share</Text>
                </TouchableOpacity>
              </View>
            </Card.Content>
          </Card>
        ))}
      </ScrollView>

      <Portal>
        <Modal
          visible={showCreatePost}
          onDismiss={() => setShowCreatePost(false)}
          contentContainerStyle={styles.createModal}
        >
          <View style={styles.modalHeader}>
            <Text variant="titleLarge" style={styles.modalTitle}>
              Create Post
            </Text>
            <IconButton
              icon="close"
              size={24}
              onPress={() => setShowCreatePost(false)}
            />
          </View>
          <TextInput
            mode="outlined"
            placeholder="What's on your mind, farmer?"
            value={postContent}
            onChangeText={setPostContent}
            multiline
            numberOfLines={4}
            style={styles.postInput}
          />
          <View style={styles.modalFooter}>
            <Text variant="bodySmall" style={styles.charCount}>
              {postContent.length} characters
            </Text>
            <Button
              mode="contained"
              onPress={handleCreatePost}
              disabled={!postContent.trim()}
            >
              Share Post
            </Button>
          </View>
        </Modal>
      </Portal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: COLORS.primary,
  },
  headerIcon: {
    backgroundColor: COLORS.primary,
    marginBottom: 10,
  },
  headerText: {
    color: COLORS.surface,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: COLORS.surface,
    opacity: 0.9,
    textAlign: 'center',
    marginTop: 5,
  },
  createPostButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    margin: 16,
    marginBottom: 8,
    padding: 4,
    paddingRight: 0,
    borderRadius: 16,
    elevation: 2,
  },
  createAvatar: {
    backgroundColor: COLORS.govPurple + '20',
    margin: 8,
  },
  createPlaceholder: {
    color: COLORS.textSecondary,
    flex: 1,
    marginLeft: 4,
  },
  feed: {
    flex: 1,
    paddingHorizontal: 16,
  },
  postCard: {
    marginBottom: 12,
    borderRadius: 16,
    elevation: 2,
  },
  postContent: {
    padding: 16,
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  authorInfo: {
    marginLeft: 12,
    flex: 1,
  },
  authorName: {
    color: COLORS.text,
    fontWeight: 'bold',
  },
  postTime: {
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  tagChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    marginLeft: 8,
  },
  tagText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  postBody: {
    color: COLORS.text,
    lineHeight: 22,
    marginBottom: 12,
  },
  postDivider: {
    marginBottom: 12,
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  actionText: {
    color: COLORS.textSecondary,
    marginLeft: 6,
    fontSize: 13,
  },
  createModal: {
    backgroundColor: COLORS.surface,
    margin: 20,
    borderRadius: 20,
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    color: COLORS.text,
    fontWeight: 'bold',
  },
  postInput: {
    marginBottom: 16,
    maxHeight: 150,
  },
  modalFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  charCount: {
    color: COLORS.textSecondary,
  },
});

export default CommunityScreen;
