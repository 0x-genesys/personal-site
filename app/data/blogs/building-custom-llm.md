# Building a LLM AI: A Human to Human explanation

No AI content was used in this blog, this is a hand written blog that describes how to build an AI by a human to a human, so there might be natural gaps. This blog is my effort to go 'under the hood' of a LLM, based on my experiences building it. I request the experts to comment on any gaps.

As a seasoned backend engineer with 13 years of experience in scalable distributed systems, I finally decided to take the leap into deep learning and generative AI. This research blog shares my journey of building a transformer-based large language model (LLM) from scratch - a model I affectionately call Neo.

**Github for Neo (open source):** [https://github.com/0x-genesont/neo](https://github.com/0x-genesont/neo)

You might browse this code to understand this blog side by side.

## From Curiosity to Commitment

The hype around generative AI had been growing for years, and I knew it was time to learn the fundamentals the hard way - moving beyond regression models and SVMs to truly understand deep learning (Although I won't contest the power of unsupervised models - they are beautiful).

I spent months juggling work and study, taking AI and mathematics courses, before I could confidently attempt building a model that exhibited stochastic intelligence.

Real world viral models, like Claude and ChatGPT are no doubt private. Open source decoder only models include Llama, Mistral and Google Gemma. These models perform well due to their multiple hidden layers and huge training data set. The real challenge comes on training these models - it requires high compute. A solo developer will not be able to afford such compute - but they can still get good compute, with valid limitations, from Kaggle, Collab. I used both to train Neo.

## Building Neo: A Transformer-Based LLM

### Architecture

This was my planned architecture - after learning from a few sources - for the Neo model. It went through some iterations first - to accommodate latest findings from the ML and AI community - and there are new papers daily!

Apologies for the bad handwriting, the architecture would become super clear in the following section:

#### Input Architecture

- **Input Tokens**: This is where our tokens' journey starts. They are sitting in their peaceful hobbit houses and then Gandalf the Grey sends them on a mission to find the next token. The tokens are first an input from the user during inference time or our training data inputs during pre-training cycles. I talk about these cycles in a section after architecture.
- **Embeddings Layer**: Model (model is a loose term, the network is better - but we tend to use model for simplicity) does not understand raw Strings / Text. It only understands vectors and matrices. Vector is a point in space, (1,1) is a vector in 2-d space. Imagine a 1024 dimension space for Neo - wait don't, your head will hurt (not in a the good way it hurts when solving the mystery of Smeagle's obsession with the ring) - just say we have that high dimensional space for now. Now embedding is point in that space. We have ~100k (100,277 to be precise) embeddings for such space. Each embedding represents a token - example 'king', 'queen', 'gravity' has their own embeddings. Usually 100k is more than enough for English language (enough to prompt the whole of LOTR). Embedding layer map inputs into vectors - from a matrix E of 100K * 1024 (Vocabulary Size X model dimension) matrix. Remember this - since same matrix E is used in reverse lookup of outputs, in the final layer - yes Neo and all decoder based transformers are symmetric in that way! The input tensor's size used for training is Batch Size (B) * Sequence length(T) = 4 * 512.
- **Layer Norm**: stands for layer normalization. Normalization is process of collapsing the spread out data between 0–1. This helps the model to judge the actual usefulness of data, while not being biased on its value. Think about this example - assume we have a spread of numbers evenly from 1 to 100, but there are some numbers in dataset near 10,000. Those outlier will skew the model understanding towards the extremes, messing with models intelligence. As we pass these numbers through the network model will learn outliers better by exploding them into big numbers. So we normalize or collapse the data between 0–1 range to let model work contextually. Vice versa is true for small numbers - information disappears. There is some math behind Normalization - which is quite interesting - but I would skip most math in the blog. Math is easily available online - understanding of it for LLM - not so much readily available. I will focus on understanding of the architecture. Here we apply a normalization before Attention - this is a pre-norm architecture. Good news about Layer Normalization is all the layers user it for this exact same purpose - the placing of it is a debate of research.

### The Core of the Model

- **Causal Self Attention**: Attention is all you need, that is the name of the white paper which changed the LLM game. This paper was like the moment Hobbits found the answer to their journey - each other. Earlier models did not have any way to "connect the dots" in English / language grammar. If I say "Gravity is a physics concept", without the attention layers LLM would just predict tokens based on occurrence of these bag of 
of words "Gravity", "physics", "concept" in learnt data. Attention layer enforces model to understand nouns, verbs, adjectives, conjecture etc. It gives weight to the relational meaning of sentences. If I continue my prompt, "How does it impact a planet." - Attention layer ensures model understands "it" means here "Gravity" and not "concept". There are some ways to achieve this, and in most modern and Neo LLM we will talk about the Grouped Query Attention, Rotational Positional Embeddings and Flash Attention:
  - **Grouped query Attention (GQA)**: In standard transformer attention is calculated, by evaluating each token against another token. The Query (Token Search), Key( Token Identity), Value (Token Content) hence generated and calculated are of O(n squared) time complexity. GQA groups the key and 
  and value of each Query - here there are 16 query heads - but only 4 KV (key-value) heads. This means 4 Query heads share a single KV pair, drastically reducing the memory footprint. This is needed for smaller LLMs training - it improves the training efficiency with minimal impact on intelligence.
  - **Dimension per head**: 1064 / 16 = 64
  - **Batch size (B)**: 4
  - **Sequence length (T)**: 16
  - **Heads**: 16 for query, 4 for KV
  - **Weight Matrix Sizes**:
    - Q => B*T*16*64
    - K => B*T*4*64
    - V => B*T*4*64
  - **Note**: Smaller size = less matrix multiplication = faster learning rate/less compute
  - **Rotational Positional Embeddings (ROPE)**: This is a complicated one, it took me lot of math and reading before I understood it. Imagine you write to AI - "the quick brown fox" - without the attention layer it would have processed all 4 words at same time, losing syntax and meaning - AI would just see it as a bag of words, without any ordering or relation. To solve this researchers used positional embeddings - stamp position on tokens. With positional embeddings AI could tell which comes first vs last but the meaning still gets lost as sentences become longer!
  - If model learnt a pattern of first half of sentence, it would invoke that pattern's neurons giving the wrong output - it might be the second half of the sentence which completely un-did the first half and was more important. Think - "I have to go to New York but I hate it over there." - AI would have booked your tickets to New York disregarding the part after 'but' !
  - To solve this issue we use Rotational Positional Embeddings (ROPE) - we use calculus and math to give the words a vector meaning (remember vector has magnitude and 
  and direction, here we are interested mostly in the direction). Now we compare the relative directions of two words (imagine 2 words representing 2 clock hands) - "go" and "hate" - it will give the model relative spatial relationship between them - regardless of their actual distance in sentence. Now imagine a 100,000 words monologue - whenever 'go' or 'hate' might come - their relative distance will always be same! Giving them same meaning in context regardless of their positions - this is very powerful concept for AI to learn, think and respond like a human. There is algebra, calculus, geometry behind this - but that is out of scope of this blog. If you understand what I conveyed, math will be quick to grasp.
  - **Flash Attention**: This is more of a hardware tweak than a software tweak. Having flash attention speeds up the training given you have High bandwidth Memory (RAM) and a small SRAM available. Usually doing attention over each token is N * N problem - if you input 32k tokens, it creates upto 1 billion size matrix - which is passed between HBM and GPU, which is a heavy operation. Flash attention breaks this big matrix into small matrices, pull them in SRAM and compute multiplications faster (GPU <> SRAM transfer is faster) - keeps the running total of the output and when its done it writes back to the slow HBM. It is a hardware improvement and adds no intelligence to the model, just speed.
- **Feed Forward Network (FFN)**: If the Attention layer is where tokens talk to each other, then the Feed-Forward Network is where our little neuron guys sit in isolation and think deeply about what they just heard. It is like the Fellowship of the ring planning their trip based on all inputs so far.
This is where the model orchestrates meaning and invokes neural pathways in a symphony to generate the next predicted token. This symphony gives context, meaning, and depth to your prompts - prompt apple, modle thinks: an apple is a sweet fruit, red in color, and grows on trees.
This network is a Universal Function Approximator, meaning it can approximate any mathematical function. In our case, that function is:
$$P(y | x)$$
where $x$ is the input sequence and $y$ is the next token.
Neural networks are a massive domain on their own, but to put it simply: imagine a geometrical space full of contours, ridges, 
edges, curves, and valleys. This is what a dense neural network represents. Since a single neuron (wx + b - remember the equation of a line?) is purely flat and linear, we use the SiLU function to bend the math, adding curves to the space to build our complex geometrical world.
This is a bit of an involved mathematical topic, but in short, SwiGLU (Multu layer perceptrons network with SiLU activation function) is the "Up and Down" architecture of this neural network. What this means is SwiGLU will push the functional space into a massive, higher-dimensional space to search for best answer, and then compress that dimension back down to fit the network's requirements.
Our inputs "traverse" this functional space (in both dimensions) until, like Mr. Frodo, they reach their 
their final destination: the Eye of Sauron. In our model, that destination is the final vocabulary probability distribution. We calculate the probability for all ~100,000 words in our vocabulary, and we usually choose the word with the highest probability as our next token.
Neo is a 14-layer network - pretty small compared to cutting-edge monsters like Claude 3 or GPT-4, but it is mighty. There is a lot to take in here, but such is the beauty of deep learning!

### Output Layers

#### Language model head & output probabilities

So, our token has survived the harrowing 14-layer journey through the Attention mechanisms and the SwiGLU geometrical mountains. It has gathered all the context it needs. But right now, it is still just a dense, 1024-dimensional mathematical vector. It doesn't speak English yet! We need a translator. Enter the Language Model Head (LM Head).

Think of the LM Head as the grand sorting hat (couldnt think of LOTR reference here :P). It takes this highly enlightened vector and multiplies it against our massive dictionary - the exact same 100,277-word vocabulary matrix we used at the very entrance of the model (a beautiful trick called Weight Tying - remember E in input layer?).

This collision produces something called Logits. Logits are chaotic, raw, unnormalized scores. The model might scream, "I give the word apple a score of 15.4, the word car a score of -42.1, and the word the a score of 8.2!" This is a mess. We can't make decisions based on raw, unbounded numbers.

To bring order to the chaos, we pass these logits through the great equalizer: the Softmax function. Softmax acts like a ruthless mathematical judge. It takes all 100,277 chaotic scores and violently squashes them into a perfect pie chart. Every single score is converted into a percentage, and all those percentages must sum to exactly 100%.

Now, instead of raw noise, we have our final Probability Distribution:

- apple: 92.4%
- the: 6 
.1%
- car: 0.0001%

Finally, the model rolls the dice. Using sampling techniques like Temperature (how crazy we want the model to be) or Top-K (only looking at the top few most likely words), the model reaches into that pie chart, pulls out the winning word, and prints it to your screen. The cycle is complete, and the entire 14-layer journey instantly begins all over again for the very next word (Decoder models are autoregressive)!

## The Training loop

A typical training loop includes:

### 1. Self Supervised training

This is where the model is fed large data. The data is masked to predict next word. Example:

- **Input:** `Beagle is a breed of dog.`
- **What model sees:** `Beagle is a breed of <mask>.`

Now model needs to predict mask. It will predict random words initially - and back propagation will 'punting' it for incorrect predictions. The Loss function's gradient will be descended by our Adam optimizer - which will decrease the loss and making the model better at predicting 'dog' in future pass.

There is a lot of information in this line and I will try to explain each of those components - some here some in follow up blogs.

I used (relatively) large corpus of data - Wikipedia text, coding text and chats data to train a curriculum in the self supervised training.

Post days of training model had learnt grammar well, it could continue the sentences you would start - but it could not learn all the real world facts. It would not understand difference between apple company and apple fruit, but it did understand what president is and what capitals are.

This is theshortcoming of small models.

Model training was done on TPU (thank you Kaggle) for speed. I used 8 epochs (we need to go through data multiple times to teach the model to adapt to the data).

### 2. Fine Tuning

Fine tuning is how the model becomes a specialist. Under the hood, models learn weight matrices - the lower loss functions nudge toward a better universal function approximations (here the function is given a set of words, predict next word - auto regressively)

Assuming these functions would work for a general task - like coding, grammar, or general knowledge in our case - we can nudge the weights in a direction to make the model more 'special 
specialized' in certain tasks. These nudges should be small enough and targeted enough - to make sure the model doesn't forget its original self supervised learning (this is called catastrophic forgetting).

We use Low Rank Adaption or LoRA for same. Purpose of LoRA is to identify to matrices - say A and B - which are low dimensional in rank (a low dimensional matrix has redundant information so impact of using these are small on weights). The A, B matrix which are found - will be used (multiplied) with original weight matrix to change the outputs of the model - or change the function of model - very slightly - in a specialist direction.

Neo was a general model trained on large corpus of data - wikipedia, chat, coding - and after fine tuning it had to become a Chain Of Thought (COT) model - that is it will take in the request from user - do COT over it - and reply. This would make Neo solve user problems - as much a 270M weights model can.

The learning process is similar to self supervised - with the small difference that original learnt weights are frozen - and new weights A x B - are learnt. Also we won 
won't run as many epochs in fine tuning - to avoid risk of failure.

We also choose only certain layers to fine-tune - for Neo Attention, SwiGLU or feed forward was chosen. I also chose output head once which led model to act like a schizophrenic patient - it completely lost its bearings and uttered non sense.

Finetuning was done on GPU.

### 3. Reinforcement Learning

RL is used for teaching the model how to behave in real world. Since Neo is not meant to go to users, but is a research only model - I have skipped this. I intend to do this in future and write a follow up blog.

## Back Propagation

This algorithm deserves its own blog. Back Prop single handedly thawed the AI winter - and allowed us to train dense neural networks. It was the cause and effect of Generative AI and deep learning - arguably.

## Conclusion

This blog is a reflection of my journey building Neo, a transformer-based generative model, in a hope that core backend engineers can step into the world of AI research - and become hands on.

Neo may not rival human intelligence, but it is a significant leap beyond traditional models.

Frankly, at such high dimensional space, even the 
the best researchers don't know what is going on at the core math level. Its pure guess work after one point - Yes Generative AI is a true mystery for sure.

It is like a gift of universe as much as it's a gift of the renowned scientists who worked tirelessly on it's core functionalities.

To be continued..

## References:

- IIT Kharagpur AI Lectures
- Advanced Mathematics Courses
- "Why Machines Learn: The Elegant Math Behind Modern AI" by award-winning science writer Anil Ananthaswamy. - I would highly recommend this book.
- Arxiv Research Papers
- Kaggle & Google Colab

