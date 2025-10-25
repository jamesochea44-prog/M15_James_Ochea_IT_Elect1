import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  Image
} from 'react-native';

const ChatAndComment = () => {
  const [activeTab, setActiveTab] = useState('chat'); // 'chat' or 'comments'
  const [messages, setMessages] = useState([
    {
      id: '1',
      text: 'Hi James? I can help you with general info!',
      sender: 'bot',
      timestamp: new Date().toLocaleTimeString()
    },
    {
      id: '2',
      text: 'Hello there, ChatBuddy! What is your name again?',
      sender: 'James', 
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [comments, setComments] = useState([
    {
      id: '1',
      text: 'Hi Mike my love mwaa! This app looks great!',
      user: 'Shana',
      timestamp: '2 hours ago',
      likes: 3
    },
    {
      id: '2',
      text: 'Hilom Shana mura kag tala tskkkk!',
      user: 'Mike',
      timestamp: '1 hour ago',
      likes: 5
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [newComment, setNewComment] = useState('');
  const flatListRef = useRef(null);

  // --- Image Sources ---
  // NOTE: Ensure these files exist in your 'assets' folder!
  const imageSources = {
    James: require('./assets/james.jpg'),
    'You (User)': require('./assets/james.jpg'), 
    bot: require('./assets/bot.jpg'), 
    Shana: require('./assets/shana.jpg'), 
    Mike: require('./assets/mike.jpg'), 
  };
  // --------------------

  // Utility to generate a consistent color based on a string (e.g., user name)
  const getProfileColor = (name) => {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    let color = '#';
    for (let i = 0; i < 3; i++) {
      let value = (hash >> (i * 8)) & 0xFF;
      color += ('00' + value.toString(16)).substr(-2);
    }
    return color;
  };

  // Function to render Profile Picture (Image or Fallback Avatar)
  const renderProfilePicture = (name) => {
    const isBot = name === 'bot';
    const imageSource = imageSources[name];

    if (imageSource) {
      // Use the Image component if a source is defined
      return (
        <Image 
          source={imageSource} 
          style={styles.avatar} 
          resizeMode="cover" 
        />
      );
    } 
    
    // Fallback: Use the generated colored initial avatar
    const initial = isBot ? '🤖' : name.startsWith('You') ? 'Y' : name.charAt(0).toUpperCase();
    const color = isBot ? '#6B5B95' : getProfileColor(name);

    return (
      <View style={[styles.avatar, { backgroundColor: color }]}>
        <Text style={styles.avatarText}>{initial}</Text>
      </View>
    );
  };

  // Auto-scroll to bottom when new messages are added
  useEffect(() => {
    if (messages.length > 0 && activeTab === 'chat') {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages, activeTab]);

  // Simple bot responses
  const getBotResponse = (userMessage) => {
    const lowerCaseMessage = userMessage.toLowerCase();

    if (lowerCaseMessage.includes('hello') || lowerCaseMessage.includes('hi')) {
      return 'Hello there! How can I assist you today?';
    } else if (lowerCaseMessage.includes('help')) {
      return 'I can help you with general information, answer questions, or just chat! What would you like to know?';
    } else if (lowerCaseMessage.includes('thank')) {
      return "You're welcome! Is there anything else I can help with?";
    } else if (lowerCaseMessage.includes('name')) {
      return 'I\'m your friendly chatbot! You can call me ChatBuddy.';
    } else {
      return "That's interesting! I'm still learning, but I'd love to chat more about that. Could you tell me more?";
    }
  };

  const handleSendMessage = () => {
    if (inputText.trim() === '') return;

    const currentUserName = 'James';

    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      text: inputText,
      sender: currentUserName,
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    // Simulate bot thinking and response
    setTimeout(() => {
      const botResponse = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(inputText),
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 800);
  };

  const handleAddComment = () => {
    if (newComment.trim() === '') return;
    const currentUserName = 'You (User)'; // Use this unique name for comments

    const comment = {
      id: Date.now().toString(),
      text: newComment,
      user: currentUserName, 
      timestamp: 'Just now',
      likes: 0
    };

    setComments(prev => [comment, ...prev]);
    setNewComment('');
    Keyboard.dismiss();
  };

  const handleLikeComment = (commentId) => {
    setComments(prev =>
      prev.map(comment =>
        comment.id === commentId
          ? { ...comment, likes: comment.likes + 1 }
          : comment
      )
    );
  };

  const renderMessage = ({ item }) => {
    const isUser = item.sender !== 'bot';
    const senderName = item.sender;

    return (
      <View style={[
        styles.messageRow,
        isUser ? styles.userRow : styles.botRow
      ]}>
        {!isUser && renderProfilePicture(senderName)}
        <View style={[
          styles.messageBubble,
          isUser ? styles.userBubble : styles.botBubble
        ]}>
          <Text style={[
            styles.messageText,
            isUser ? styles.userMessageText : styles.botMessageText
          ]}>
            {item.text}
          </Text>
          <Text style={[
            styles.timestamp,
            isUser ? styles.userTimestamp : styles.botTimestamp
          ]}>
            {item.timestamp}
          </Text>
        </View>
        {isUser && renderProfilePicture(senderName)}
      </View>
    );
  };

  const renderComment = ({ item }) => (
    <View style={styles.commentCardContainer}>
      {renderProfilePicture(item.user)}
      <View style={styles.commentCard}>
        <View style={styles.commentHeader}>
          <Text style={styles.userName}>{item.user}</Text>
          <Text style={styles.timestamp}>{item.timestamp}</Text>
        </View>
        <Text style={styles.commentText}>{item.text}</Text>
        <TouchableOpacity
          style={styles.likeButton}
          onPress={() => handleLikeComment(item.id)}
        >
          <Text style={styles.likeText}>👍 {item.likes}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // Set the offset to the height of your custom header (approx 40px padding + 3px border + 30px tab height)
  // A safe, slightly larger value often works well. 90 is a good starting point for iOS, but for full screen
  // a smaller value, or using the 'position' behavior, is often better.
  const KEYBOARD_VERTICAL_OFFSET = Platform.OS === 'ios' ? 44 : 0; 
  // We'll use the 'position' behavior on iOS for chat, which is often more reliable for full-screen chat
  // and the 'padding' behavior for comments to raise the input itself.

  return (
    <View style={styles.container}>
      {/* Header with Tabs */}
      <View style={styles.header}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'chat' && styles.activeTab]}
          onPress={() => setActiveTab('chat')}
        >
          <Text style={[styles.tabText, activeTab === 'chat' && styles.activeTabText]}>
            💬 Chat
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'comments' && styles.activeTab]}
          onPress={() => setActiveTab('comments')}
        >
          <Text style={[styles.tabText, activeTab === 'comments' && styles.activeTabText]}>
            💭 Comments
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content Area - Wrapped in a container that takes the remaining space */}
      <View style={styles.content}>
        {activeTab === 'chat' ? (
          <KeyboardAvoidingView
            style={styles.content} // Apply flex: 1 here to make it fill the space
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={KEYBOARD_VERTICAL_OFFSET} 
          >
            <FlatList
              ref={flatListRef}
              data={messages}
              renderItem={renderMessage}
              keyExtractor={item => item.id}
              style={styles.messagesList}
              contentContainerStyle={styles.messagesContainer}
            />

            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                value={inputText}
                onChangeText={setInputText}
                placeholder="Type a message..."
                placeholderTextColor="#999"
                onSubmitEditing={handleSendMessage}
              />
              <TouchableOpacity style={styles.sendButton} onPress={handleSendMessage}>
                <Text style={styles.sendButtonText}>Send</Text>
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>
        ) : (
          <KeyboardAvoidingView
            style={styles.content} // Apply flex: 1 here to make it fill the space
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={KEYBOARD_VERTICAL_OFFSET}
          >
            <FlatList
              data={comments}
              renderItem={renderComment}
              keyExtractor={item => item.id}
              style={styles.commentsList}
              contentContainerStyle={styles.commentsContainer}
            />

            <View style={styles.commentInputContainer}>
              <TextInput
                style={styles.commentInput}
                value={newComment}
                onChangeText={setNewComment}
                placeholder="Write a comment..."
                placeholderTextColor="#999"
                multiline
              />
              <TouchableOpacity style={styles.postButton} onPress={handleAddComment}>
                <Text style={styles.postButtonText}>Post</Text>
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    backgroundColor: '#007AFF',
    paddingTop: 40, // Space for status bar
  },
  tab: {
    flex: 1,
    padding: 15,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: 'white',
  },
  tabText: {
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '600',
    fontSize: 16,
  },
  activeTabText: {
    color: 'white',
  },
  content: {
    flex: 1, // Crucial: Makes content take up remaining space
  },
  // --- Profile Picture Styles ---
  avatar: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
    borderWidth: 1,
    borderColor: '#eee',
  },
  avatarText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  // --- Chat Styles ---
  messagesList: {
    flex: 1,
  },
  messagesContainer: {
    padding: 10,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginVertical: 4,
  },
  userRow: {
    justifyContent: 'flex-end',
  },
  botRow: {
    justifyContent: 'flex-start',
  },
  messageBubble: {
    maxWidth: '70%', 
    padding: 12,
    borderRadius: 18,
  },
  userBubble: {
    backgroundColor: '#007AFF',
    borderBottomRightRadius: 5,
  },
  botBubble: {
    backgroundColor: '#E5E5EA',
    borderBottomLeftRadius: 5,
  },
  messageText: {
    fontSize: 16,
  },
  userMessageText: {
    color: 'white',
  },
  botMessageText: {
    color: '#000',
  },
  timestamp: {
    fontSize: 10,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  userTimestamp: {
    color: 'rgba(255,255,255,0.7)',
  },
  botTimestamp: {
    color: 'rgba(0,0,0,0.5)',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginRight: 10,
    fontSize: 16,
  },
  sendButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    justifyContent: 'center',
  },
  sendButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  // --- Comments Styles ---
  commentsList: {
    flex: 1,
  },
  commentsContainer: {
    padding: 15,
  },
  commentCardContainer: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  commentCard: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#34C759',
  },
  commentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  userName: {
    fontWeight: 'bold',
    color: '#007AFF',
    fontSize: 14,
  },
  commentText: {
    color: '#333',
    lineHeight: 20,
    fontSize: 15,
    marginBottom: 8,
  },
  commentInputContainer: {
    flexDirection: 'row',
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    backgroundColor: '#f9f9f9',
    alignItems: 'flex-end',
  },
  commentInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 12,
    marginRight: 10,
    minHeight: 50,
    backgroundColor: '#fff',
    fontSize: 15,
  },
  postButton: {
    backgroundColor: '#34C759',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    justifyContent: 'center',
  },
  postButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  likeButton: {
    alignSelf: 'flex-end',
    padding: 5,
  },
  likeText: {
    color: '#666',
    fontSize: 12,
  },
});

export default ChatAndComment;
